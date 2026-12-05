'use client';

import React, { useState, useEffect } from 'react';
import AuthGuard from '../components/AuthGuard';
import Link from 'next/link';
import {
  ShieldAlert,
  PhoneCall,
  Send,
  FastForward,
  RefreshCw,
  Home,
  AlertTriangle,
  Users,
  BookOpen,
  LogOut,
  Volume2,
  MapPin,
  Filter,
  Eye,
  Lock,
} from 'lucide-react';
import { supabase } from '../lib/supabase';

const RESPONSE_TEMPLATES = [
  {
    key: 'UNIT_DISPATCHED',
    label: 'Dispatch Nearest Unit',
    text: 'GBV Response Unit has been assigned to your area. Keep your phone nearby if safe and do not unlock doors unless verifying our officer badge.',
  },
  {
    key: 'SAFE_CHECKIN',
    label: 'Safe Check-In Prompt',
    text: 'Police desk checking in: Are you currently in a safe space? Reply "SAFE" or "NEED CALL" via in-app message.',
  },
  {
    key: 'HEALTH_ESCORT',
    label: 'Medical & Counseling Escort',
    text: 'We have coordinated with partner 24/7 health & counseling support. Let us know if you would like assistance reaching a facility.',
  },
];

const STATUS_OPTIONS = ['RECEIVED', 'URGENT', 'IN_REVIEW', 'DISPATCHED', 'RESOLVED'];

export default function PolicePortalPage() {
  const [reports, setReports] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [showUnsharedAudit, setShowUnsharedAudit] = useState(false);

  // Simulated clock / +3 days escalation state
  const [simulatedDaysOffset, setSimulatedDaysOffset] = useState(0);
  const [effectiveNow, setEffectiveNow] = useState(() => new Date());
  const [simulatingEscalation, setSimulatingEscalation] = useState(false);
  const [bannerNotice, setBannerNotice] = useState('');

  // Messaging & Live Call state
  const [replyText, setReplyText] = useState('');
  const [sendingReply, setSendingReply] = useState(false);
  const [liveCall, setLiveCall] = useState(null);

  useEffect(() => {
    setEffectiveNow(new Date(Date.now() + simulatedDaysOffset * 24 * 60 * 60 * 1000));
  }, [simulatedDaysOffset]);

  const loadReports = async (keepSelectedId = null) => {
    setLoading(true);
    try {
      let query = supabase
        .from('reports')
        .select('*')
        .order('created_at', { ascending: false });

      if (!showUnsharedAudit) {
        query = query.eq('legal_interference', true);
      }

      const { data, error } = await query;
      if (error) throw error;

      const list = data || [];
      setReports(list);

      const target =
        list.find((r) => r.id === (keepSelectedId || selectedReport?.id)) || list[0] || null;
      setSelectedReport(target);

      if (target) {
        await loadMessagesForReport(target.id);
      } else {
        setMessages([]);
      }
    } catch (err) {
      setBannerNotice(err.message || 'Failed to load reports from Supabase.');
    } finally {
      setLoading(false);
    }
  };

  const loadMessagesForReport = async (reportId) => {
    const { data } = await supabase
      .from('report_messages')
      .select('*')
      .eq('report_id', reportId)
      .order('created_at', { ascending: true });
    setMessages(data || []);
  };

  useEffect(() => {
    loadReports();

    const repChannel = supabase
      .channel('police:reports')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'reports' }, () => {
        loadReports();
      })
      .subscribe();

    const msgChannel = supabase
      .channel('police:report_messages')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'report_messages' },
        (payload) => {
          const activeId = selectedReport?.id;
          if (activeId && payload?.new?.report_id === activeId) {
            loadMessagesForReport(activeId);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(repChannel);
      supabase.removeChannel(msgChannel);
    };
  }, [showUnsharedAudit]);

  const handleSelectReport = async (rep) => {
    setSelectedReport(rep);
    await loadMessagesForReport(rep.id);
  };

  const handleUpdateStatus = async (reportId, nextStatus) => {
    const { error } = await supabase
      .from('reports')
      .update({ status: nextStatus })
      .eq('id', reportId);

    if (!error) {
      setBannerNotice(`Case status updated to ${nextStatus}.`);
      await loadReports(reportId);
    }
  };

  const sendPoliceMessage = async (contentText, templateKey = 'POLICE_REPLY') => {
    if (!selectedReport || !contentText.trim()) return;
    setSendingReply(true);
    try {
      const { error } = await supabase.from('report_messages').insert([
        {
          report_id: selectedReport.id,
          sender: 'POLICE',
          template_key: templateKey,
          content: contentText.trim(),
          include_health_card: Boolean(selectedReport.health_interference),
        },
      ]);
      if (error) throw error;
      setReplyText('');
      await loadMessagesForReport(selectedReport.id);
    } catch (err) {
      setBannerNotice(err.message || 'Could not send message.');
    } finally {
      setSendingReply(false);
    }
  };

  // Live Call Trigger
  const triggerLiveCall = (rep) => {
    const targetNumber = rep?.contact_info || '991';
    setLiveCall({
      refCode: rep?.reference_code || 'CASE',
      number: targetNumber,
      stage: 'Initiating secure dispatch call...',
    });

    setTimeout(() => {
      setLiveCall((prev) =>
        prev ? { ...prev, stage: 'Connected with Duty Officer & Reporter' } : null
      );
    }, 1300);

    // Log call note into report_messages
    if (rep?.id) {
      supabase
        .from('report_messages')
        .insert([
          {
            report_id: rep.id,
            sender: 'POLICE',
            template_key: 'LIVE_CALL_LOG',
            content: `Police dispatch initiated a live call (${targetNumber}) regarding case ${rep.reference_code}.`,
            include_health_card: false,
          },
        ])
        .then(() => loadMessagesForReport(rep.id));
    }
  };

  // Simulate +3 Days Escalation
  const handleSimulatePlus3Days = async () => {
    setSimulatingEscalation(true);
    setBannerNotice('');
    try {
      const nextOffset = simulatedDaysOffset + 3;
      setSimulatedDaysOffset(nextOffset);

      // Escalate open/unacknowledged legal-interference cases
      const candidates = reports.filter(
        (r) => r.legal_interference && !['RESOLVED', 'URGENT'].includes(r.status)
      );

      for (const item of candidates) {
        await supabase.from('reports').update({ status: 'URGENT' }).eq('id', item.id);
        await supabase.from('report_messages').insert([
          {
            report_id: item.id,
            sender: 'POLICE',
            template_key: 'SLA_ESCALATION_3D',
            content: `[+${nextOffset} Days SLA Escalation] Case ${item.reference_code} automatically escalated to URGENT supervisor review for follow-up.`,
            include_health_card: false,
          },
        ]);
      }

      setBannerNotice(
        `Simulated +3 Days (Total: +${nextOffset}d): Escalated ${candidates.length} active case(s) to URGENT supervisor queue.`
      );
      await loadReports(selectedReport?.id);
    } catch (err) {
      setBannerNotice(err.message || 'Escalation simulation encountered an error.');
    } finally {
      setSimulatingEscalation(false);
    }
  };

  const filteredReports = reports.filter((r) => {
    if (statusFilter === 'ALL') return true;
    return r.status === statusFilter;
  });

  const urgentCount = reports.filter((r) => r.status === 'URGENT').length;

  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#F5EEFF] via-white to-[#F3E8FF] text-[#2E1065]">
        {/* Top Navigation */}
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Link href="/home" className="text-xl sm:text-2xl font-extrabold text-[#4C1D95]">
                መልሕቅ <span className="text-xs font-semibold text-purple-600">Police Portal</span>
              </Link>
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-100 text-[#4C1D95] text-xs font-bold">
                <Lock className="w-3 h-3" />
                Legal-Interference Queue
              </span>
            </div>

            <nav className="hidden md:flex items-center gap-2 text-sm font-semibold">
              <Link
                href="/home"
                className="flex items-center gap-1 px-3 py-1.5 rounded-full text-[#3B0764] hover:bg-purple-100"
              >
                <Home className="w-4 h-4 text-purple-600" />
                Home
              </Link>
              <Link
                href="/report"
                className="flex items-center gap-1 px-3 py-1.5 rounded-full text-[#3B0764] hover:bg-purple-100"
              >
                <AlertTriangle className="w-4 h-4 text-purple-600" />
                Report Page
              </Link>
              <Link
                href="/learn"
                className="flex items-center gap-1 px-3 py-1.5 rounded-full text-[#3B0764] hover:bg-purple-100"
              >
                <BookOpen className="w-4 h-4 text-purple-600" />
                Learn
              </Link>
              <Link
                href="/safe-circle"
                className="flex items-center gap-1 px-3 py-1.5 rounded-full text-[#3B0764] hover:bg-purple-100"
              >
                <Users className="w-4 h-4 text-purple-600" />
                Safe Circle
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSimulatePlus3Days}
                disabled={simulatingEscalation}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#4C1D95] hover:bg-[#3B0764] text-white text-xs font-extrabold shadow transition disabled:opacity-60"
              >
                <FastForward className="w-3.5 h-3.5" />
                {simulatingEscalation ? 'Advancing...' : 'Simulate +3 Days'}
              </button>

              <button
                type="button"
                onClick={() => window.location.replace('https://www.google.com')}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
              >
                <LogOut className="w-3.5 h-3.5" />
                Quick Exit
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
          {/* Top Command Summary Bar */}
          <div className="bg-white rounded-3xl border border-purple-200 p-5 sm:p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#4C1D95] flex items-center gap-2.5">
                <ShieldAlert className="w-7 h-7 text-[#6D28D9]" />
                Law Enforcement & Legal Response Command
              </h1>
              <p className="text-xs sm:text-sm text-purple-800/80 mt-1">
                Displays only reports where the user opted into <strong>Legal Interference</strong>{' '}
                (<code>legal_interference = true</code>). Simulated Clock:{' '}
                <strong>{effectiveNow.toLocaleDateString()}</strong>{' '}
                {simulatedDaysOffset > 0 && (
                  <span className="ml-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold">
                    +{simulatedDaysOffset} Days
                  </span>
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="px-4 py-2 rounded-2xl bg-purple-50 border border-purple-200 text-xs font-extrabold text-[#4C1D95]">
                Shared Cases: {reports.length}
              </div>
              <div className="px-4 py-2 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-extrabold text-rose-700">
                URGENT: {urgentCount}
              </div>
              <button
                type="button"
                onClick={() => loadReports(selectedReport?.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl border border-purple-200 bg-white hover:bg-purple-50 text-xs font-bold text-[#4C1D95]"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Sync DB
              </button>
              <button
                type="button"
                onClick={() => setShowUnsharedAudit(!showUnsharedAudit)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl border text-xs font-bold transition ${
                  showUnsharedAudit
                    ? 'bg-amber-100 border-amber-300 text-amber-950'
                    : 'bg-purple-50 border-purple-200 text-purple-800'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                {showUnsharedAudit ? 'Showing All DB Rows (Audit)' : 'Strict Legal-Only Filter'}
              </button>
            </div>
          </div>

          {/* Live Call Banner */}
          {liveCall && (
            <div className="bg-[#3B0764] text-white rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-lg">
              <div className="flex items-center gap-3">
                <PhoneCall className="w-5 h-5 text-emerald-300 animate-pulse" />
                <div>
                  <p className="text-sm font-extrabold">
                    Live Call • Case {liveCall.refCode} → {liveCall.number}
                  </p>
                  <p className="text-xs text-purple-200">{liveCall.stage}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLiveCall(null)}
                className="px-3.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
              >
                End Call
              </button>
            </div>
          )}

          {bannerNotice && (
            <div className="bg-purple-100 border border-purple-300 text-[#3B0764] rounded-2xl px-4 py-3 text-xs sm:text-sm font-bold flex items-center justify-between">
              <span>{bannerNotice}</span>
              <button
                type="button"
                onClick={() => setBannerNotice('')}
                className="text-xs underline ml-3"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Filter Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-purple-800 mr-1">
              <Filter className="w-3.5 h-3.5" />
              Filter Status:
            </span>
            {['ALL', 'URGENT', 'RECEIVED', 'IN_REVIEW', 'DISPATCHED', 'RESOLVED'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
                  statusFilter === st
                    ? 'bg-[#4C1D95] text-white border-[#4C1D95]'
                    : 'bg-white text-[#3B0764] border-purple-200 hover:bg-purple-50'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {/* Main 12-Column Split: Left Queue (5 cols), Right Case Drawer & Thread (7 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Database Case Queue */}
            <div className="lg:col-span-5 bg-white rounded-3xl border border-purple-200 shadow-sm p-5 space-y-3">
              <h2 className="text-base font-extrabold text-[#4C1D95]">
                Incoming Cases ({filteredReports.length})
              </h2>

              {loading ? (
                <p className="text-xs text-purple-700 py-6 text-center">
                  Loading reports from Supabase...
                </p>
              ) : filteredReports.length === 0 ? (
                <div className="p-6 rounded-2xl bg-purple-50 text-center space-y-2">
                  <p className="text-sm font-bold text-[#4C1D95]">
                    No reports with Legal Interference enabled yet.
                  </p>
                  <p className="text-xs text-purple-700">
                    Open <strong>/report</strong> in another tab, check{' '}
                    <strong>Legal Interference</strong>, and submit a report to see it appear here.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[620px] overflow-y-auto pr-1">
                  {filteredReports.map((rep) => {
                    const isSelected = selectedReport?.id === rep.id;
                    return (
                      <div
                        key={rep.id}
                        onClick={() => handleSelectReport(rep)}
                        className={`p-4 rounded-2xl border-2 cursor-pointer transition ${
                          isSelected
                            ? 'border-[#5B21B6] bg-purple-50 shadow-sm'
                            : 'border-purple-100 bg-white hover:border-purple-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-extrabold text-[#3B0764]">
                            {rep.reference_code}
                          </span>
                          <span
                            className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                              rep.status === 'URGENT'
                                ? 'bg-rose-100 text-rose-700'
                                : rep.status === 'DISPATCHED'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-purple-100 text-[#4C1D95]'
                            }`}
                          >
                            {rep.status}
                          </span>
                        </div>

                        <p className="text-xs text-purple-800 mt-1 font-medium">
                          {rep.setting} •{' '}
                          {rep.reporting_for === 'someone_else' ? 'Third-Party Report' : 'Self Report'}
                        </p>

                        {rep.location_area && (
                          <p className="text-[11px] text-purple-600 mt-1 flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {rep.location_area}
                          </p>
                        )}

                        {!rep.legal_interference && (
                          <span className="inline-block mt-1.5 text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900">
                            Unshared (Audit View)
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right: Selected Case Details, Live Call, Templates & Thread */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-purple-200 shadow-lg p-6 space-y-5">
              {!selectedReport ? (
                <p className="text-sm text-purple-700 py-12 text-center">
                  Select a report from the queue to view details and respond.
                </p>
              ) : (
                <>
                  {/* Case Header & Actions */}
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-purple-100 pb-4">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h2 className="text-xl font-extrabold text-[#4C1D95]">
                          Case {selectedReport.reference_code}
                        </h2>
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-purple-100 text-[#4C1D95]">
                          Lang: {(selectedReport.language || 'en').toUpperCase()}
                        </span>
                      </div>
                      <p className="text-xs text-purple-700 mt-1">
                        Setting: <strong>{selectedReport.setting}</strong> • Area:{' '}
                        <strong>{selectedReport.location_area || 'Not specified'}</strong> • Contact:{' '}
                        <strong>{selectedReport.contact_info || 'In-App Only'}</strong>
                      </p>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={() => triggerLiveCall(selectedReport)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        Live Call
                      </button>

                      <select
                        value={selectedReport.status}
                        onChange={(e) => handleUpdateStatus(selectedReport.id, e.target.value)}
                        className="px-3 py-2 rounded-xl border border-purple-200 bg-purple-50 text-xs font-extrabold text-[#3B0764] focus:outline-none"
                      >
                        {STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Violence Types & Statement */}
                  <div className="space-y-3">
                    {Array.isArray(selectedReport.violence_types) &&
                      selectedReport.violence_types.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {selectedReport.violence_types.map((vt) => (
                            <span
                              key={vt}
                              className="px-3 py-1 rounded-full bg-purple-100 text-[#4C1D95] text-xs font-bold"
                            >
                              {vt}
                            </span>
                          ))}
                        </div>
                      )}

                    <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100 text-sm text-[#2E1065]">
                      {selectedReport.description || 'No written description provided.'}
                    </div>

                    {selectedReport.audio_url && (
                      <div className="p-3 rounded-2xl bg-purple-50 border border-purple-200 flex items-center gap-3">
                        <Volume2 className="w-4 h-4 text-[#5B21B6] shrink-0" />
                        <audio controls src={selectedReport.audio_url} className="h-9 flex-1" />
                      </div>
                    )}
                  </div>

                  {/* Pre-Filled Response Templates */}
                  <div className="space-y-2">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#5B21B6]">
                      Quick Pre-Filled Response Templates
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {RESPONSE_TEMPLATES.map((tpl) => (
                        <button
                          key={tpl.key}
                          type="button"
                          onClick={() => sendPoliceMessage(tpl.text, tpl.key)}
                          className="px-3 py-1.5 rounded-xl bg-purple-100 hover:bg-purple-200 text-[#3B0764] text-xs font-bold transition"
                        >
                          + {tpl.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Case Message Log */}
                  <div className="space-y-2.5 pt-2 border-t border-purple-100">
                    <h3 className="text-sm font-extrabold text-[#4C1D95]">
                      Case Communication Thread ({messages.length})
                    </h3>

                    <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                      {messages.map((m) => (
                        <div
                          key={m.id}
                          className={`p-3 rounded-2xl text-xs sm:text-sm ${
                            m.sender === 'POLICE'
                              ? 'bg-[#4C1D95] text-white ml-6'
                              : 'bg-purple-50 text-[#2E1065] border border-purple-100 mr-6'
                          }`}
                        >
                          <div className="text-[10px] font-bold opacity-80 mb-0.5">
                            {m.sender} {m.template_key ? `• ${m.template_key}` : ''}
                          </div>
                          <p>{m.content}</p>
                        </div>
                      ))}
                    </div>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        sendPoliceMessage(replyText, 'CUSTOM_DISPATCH');
                      }}
                      className="flex items-center gap-2 pt-1"
                    >
                      <input
                        type="text"
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Write a response or dispatch update..."
                        className="flex-1 px-4 py-2.5 rounded-xl bg-purple-50/50 border border-purple-200 text-xs sm:text-sm focus:outline-none focus:bg-white focus:border-[#6D28D9]"
                      />
                      <button
                        type="submit"
                        disabled={sendingReply}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#4C1D95] hover:bg-[#3B0764] text-white text-xs font-bold disabled:opacity-50"
                      >
                        <Send className="w-3.5 h-3.5" />
                        Send
                      </button>
                    </form>
                  </div>
                </>
              )}
            </div>
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}