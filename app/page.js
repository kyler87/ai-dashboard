"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

function Icon({ name, className = "h-5 w-5" }) {
  const commonProps = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
  };

  const icons = {
    brain: (
      <svg {...commonProps}>
        <path d="M9 3a3 3 0 0 0-3 3v1a3 3 0 0 0-2 5.2A3.5 3.5 0 0 0 7.5 18H9" />
        <path d="M15 3a3 3 0 0 1 3 3v1a3 3 0 0 1 2 5.2A3.5 3.5 0 0 1 16.5 18H15" />
        <path d="M9 3v18" />
        <path d="M15 3v18" />
        <path d="M9 8h2" />
        <path d="M13 8h2" />
        <path d="M9 14h2" />
        <path d="M13 14h2" />
      </svg>
    ),
    bot: (
      <svg {...commonProps}>
        <rect x="5" y="8" width="14" height="10" rx="2" />
        <path d="M12 8V4" />
        <circle cx="12" cy="4" r="1" />
        <path d="M9 13h.01" />
        <path d="M15 13h.01" />
        <path d="M9 17h6" />
      </svg>
    ),
    zap: (
      <svg {...commonProps}>
        <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" />
      </svg>
    ),
    database: (
      <svg {...commonProps}>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
        <path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
      </svg>
    ),
    play: (<svg {...commonProps}><path d="M8 5v14l11-7L8 5z" /></svg>),
    save: (<svg {...commonProps}><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" /><path d="M17 21v-8H7v8" /><path d="M7 3v5h8" /></svg>),
    history: (<svg {...commonProps}><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 3v6h6" /><path d="M12 7v5l3 2" /></svg>),
    settings: (<svg {...commonProps}><circle cx="12" cy="12" r="3" /><path d="M12 1v4" /><path d="M12 19v4" /><path d="M4.2 4.2 7 7" /><path d="M17 17l2.8 2.8" /><path d="M1 12h4" /><path d="M19 12h4" /><path d="M4.2 19.8 7 17" /><path d="M17 7l2.8-2.8" /></svg>),
    check: (<svg {...commonProps}><path d="M20 6 9 17l-5-5" /></svg>),
    alert: (<svg {...commonProps}><circle cx="12" cy="12" r="10" /><path d="M12 8v4" /><path d="M12 16h.01" /></svg>),
    upload: (<svg {...commonProps}><path d="M12 3v12" /><path d="M7 8l5-5 5 5" /><path d="M5 21h14" /></svg>),
    download: (<svg {...commonProps}><path d="M12 21V9" /><path d="M7 16l5 5 5-5" /><path d="M5 3h14" /></svg>),
    template: (<svg {...commonProps}><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M4 10h16" /><path d="M10 10v10" /></svg>),
    terminal: (<svg {...commonProps}><path d="m4 17 5-5-5-5" /><path d="M12 19h8" /></svg>),
  };

  return icons[name] || icons.alert;
}

const tools = [
  { id: "chatgpt", name: "ChatGPT", role: "Main brain", description: "Reasoning, planning, routing, summarizing, and task orchestration.", icon: "brain", setupKey: "openaiEndpoint", setupLabel: "OpenAI backend route", setupPlaceholder: "/api/openai", required: true },
  { id: "claude", name: "Claude", role: "Writing specialist", description: "Long-form writing, rewriting, tone improvement, and polished drafts.", icon: "bot", setupKey: "anthropicEndpoint", setupLabel: "Anthropic backend route", setupPlaceholder: "/api/anthropic", required: true },
  { id: "zapier", name: "Zapier", role: "Automation", description: "Triggers workflows across Gmail, Slack, CRM, Sheets, and other apps.", icon: "zap", setupKey: "zapierWebhook", setupLabel: "Zapier webhook URL", setupPlaceholder: "https://hooks.zapier.com/hooks/catch/...", required: false },
  { id: "memory", name: "Notion / Google Drive", role: "Memory", description: "Stores outputs, retrieves knowledge, and keeps project context.", icon: "database", setupKey: "memoryEndpoint", setupLabel: "Memory backend route", setupPlaceholder: "/api/memory", required: false },
];

const workflows = [
  { id: "brainstorm", name: "Brainstorm", route: ["chatgpt", "claude"], description: "Generate ideas with ChatGPT, then polish with Claude." },
  { id: "write_and_save", name: "Write & Save", route: ["chatgpt", "claude", "memory"], description: "Create content, refine it, then save to memory." },
  { id: "automate", name: "Automate Task", route: ["chatgpt", "zapier"], description: "Turn a request into an action through Zapier webhooks." },
  { id: "full_pipeline", name: "Full Pipeline", route: ["chatgpt", "claude", "memory", "zapier"], description: "Plan, write, save, and trigger an automation." },
];

const templates = [
  { id: "content_launch", name: "Content launch", workflowId: "write_and_save", prompt: "Create a launch announcement with a short headline, 3 bullet benefits, and a polished LinkedIn post." },
  { id: "lead_followup", name: "Lead follow-up", workflowId: "automate", prompt: "Draft a warm follow-up email for a new lead, then trigger the CRM follow-up automation." },
  { id: "research_brief", name: "Research brief", workflowId: "brainstorm", prompt: "Create a structured research brief with assumptions, key questions, and recommended next steps." },
  { id: "full_operator", name: "Full operator run", workflowId: "full_pipeline", prompt: "Plan, write, save, and trigger an automation for a new AI-powered customer support workflow." },
];

const defaultConfig = { openaiEndpoint: "/api/openai", anthropicEndpoint: "/api/anthropic", zapierWebhook: "", memoryEndpoint: "/api/memory" };

function createId() { return globalThis.crypto?.randomUUID ? globalThis.crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`; }
function getWorkflow(workflowId) { return workflows.find((workflow) => workflow.id === workflowId) || workflows[0]; }
function getTool(toolId) { return tools.find((tool) => tool.id === toolId) || tools[0]; }
function formatRoute(route) { return route.map((toolId) => getTool(toolId).name).join(" -> "); }
function isToolConfigured(tool, config) { if (!tool.required && !config[tool.setupKey]?.trim()) return true; return Boolean(config[tool.setupKey]?.trim()); }
function getConfiguredServices(config) { return tools.reduce((total, tool) => total + (isToolConfigured(tool, config) ? 1 : 0), 0); }
function getMissingServices(workflow, config) { return workflow.route.filter((toolId) => !isToolConfigured(getTool(toolId), config)); }
function buildRequestPayload(prompt, workflow, mode) { return { runId: createId(), mode, workflow: { id: workflow.id, name: workflow.name, route: workflow.route.map((toolId) => getTool(toolId).name) }, input: { prompt, createdAt: new Date().toISOString() } }; }
function buildWorkflowSteps(prompt, workflow, config, mode) { return workflow.route.map((toolId, index) => { const tool = getTool(toolId); const configured = isToolConfigured(tool, config); const endpoint = config[tool.setupKey] || ""; const willCallLive = mode === "live" && configured && Boolean(endpoint.trim()); return { id: `${toolId}-${index}`, toolId, toolName: tool.name, configured, endpoint, mode: willCallLive ? "live" : "simulation", message: willCallLive ? `${tool.name} will call ${endpoint}.` : configured ? `${tool.name} is ready. This step is simulated until backend handlers are connected.` : `${tool.name} is missing setup, so this step is simulated.`, payload: { prompt, step: index + 1, tool: tool.name, endpoint } }; }); }
function runWorkflowSimulation(prompt, workflowId, config = defaultConfig, mode = "simulation") { const selected = getWorkflow(workflowId); const steps = buildWorkflowSteps(prompt, selected, config, mode); const missingServices = getMissingServices(selected, config).map((toolId) => getTool(toolId).name); const payload = buildRequestPayload(prompt, selected, mode); const canRunLive = mode === "live" && missingServices.length === 0; const status = canRunLive ? "live-ready" : missingServices.length === 0 ? "ready" : "simulated"; const logs = steps.map((step, index) => ({ id: `${step.id}-log`, time: new Date().toLocaleTimeString(), level: step.mode === "live" ? "ready" : "info", text: `Step ${index + 1}: ${step.message}` })); return { id: payload.runId, createdAt: new Date().toLocaleString(), workflow: selected.name, prompt, steps, logs, payload, status, output: `Workflow ${status}.\n\nRoute: ${formatRoute(selected.route)}\n\nInput received:\n${prompt}\n\n${missingServices.length ? `Missing setup: ${missingServices.join(", ")}.` : "All required services in this workflow are ready."}` }; }
function assertTest(condition, message) { if (!condition) throw new Error(message); }
function runTests() { const workflowResult = runWorkflowSimulation("Test prompt", "brainstorm", defaultConfig); assertTest(workflowResult.workflow === "Brainstorm", "Expected known workflow to be selected"); assertTest(workflowResult.output.includes("ChatGPT -> Claude"), "Expected selected workflow route in output"); assertTest(workflowResult.prompt === "Test prompt", "Expected original prompt to be preserved"); assertTest(typeof workflowResult.id === "string" && workflowResult.id.length > 0, "Expected result id to be generated"); const fallbackResult = runWorkflowSimulation("Fallback prompt", "missing_workflow", defaultConfig); assertTest(fallbackResult.workflow === workflows[0].name, "Expected invalid workflow to fall back to first workflow"); assertTest(fallbackResult.output.includes(formatRoute(workflows[0].route)), "Expected fallback route in output"); const ids = new Set([createId(), createId(), createId()]); assertTest(ids.size === 3, "Expected generated ids to be unique across quick calls"); assertTest(getWorkflow("full_pipeline").name === "Full Pipeline", "Expected getWorkflow to return the selected workflow"); assertTest(getWorkflow("bad_id").id === workflows[0].id, "Expected getWorkflow to fall back safely"); assertTest(Boolean(Icon({ name: "missing", className: "test-icon" })), "Expected unknown icon names to fall back to alert icon"); const fullConfig = { openaiEndpoint: "/api/openai", anthropicEndpoint: "/api/anthropic", zapierWebhook: "https://hooks.zapier.com/hooks/catch/example", memoryEndpoint: "/api/memory" }; const readyResult = runWorkflowSimulation("Ready prompt", "full_pipeline", fullConfig); assertTest(readyResult.status === "ready", "Expected full config to mark workflow ready in simulation mode"); assertTest(readyResult.steps.length === 4, "Expected full pipeline to include four steps"); assertTest(getConfiguredServices(fullConfig) === 4, "Expected all four services to be configured"); assertTest(getMissingServices(getWorkflow("automate"), defaultConfig).length === 0, "Expected automate workflow to be ready with optional Zapier empty"); assertTest(isToolConfigured(getTool("zapier"), defaultConfig), "Expected optional Zapier to be treated as ready when empty"); const brokenConfig = { ...defaultConfig, openaiEndpoint: "" }; assertTest(getMissingServices(getWorkflow("brainstorm"), brokenConfig).length === 1, "Expected missing required OpenAI backend route to block readiness"); const liveResult = runWorkflowSimulation("Live prompt", "full_pipeline", fullConfig, "live"); assertTest(liveResult.status === "live-ready", "Expected live mode with full config to be live-ready"); assertTest(liveResult.steps.every((step) => step.mode === "live"), "Expected every step to be live in live-ready mode"); assertTest(liveResult.payload.workflow.route.length === 4, "Expected payload to include workflow route"); assertTest(templates.find((item) => item.id === "content_launch").workflowId === "write_and_save", "Expected content launch template to target write and save workflow"); return true; }
const testsPassed = runTests();

function Button({ children, className = "", variant = "solid", disabled = false, ...props }) { const variantClass = variant === "outline" ? "border border-slate-200 bg-white text-slate-900 hover:bg-slate-100" : "bg-slate-950 text-white hover:bg-slate-800"; return <button type="button" disabled={disabled} className={`inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${variantClass} ${className}`} {...props}>{children}</button>; }
function Card({ children, className = "" }) { return <div className={`rounded-2xl bg-white shadow-sm ${className}`}>{children}</div>; }
function CardContent({ children, className = "" }) { return <div className={className}>{children}</div>; }
function ConfigInput({ id, label, value, placeholder, onChange }) { return <div className="space-y-2"><label htmlFor={id} className="text-sm font-medium text-slate-700">{label}</label><input id={id} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} type="text" className="w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm outline-none focus:border-slate-400" /></div>; }
function JsonBlock({ value }) { return <pre className="max-h-80 overflow-auto whitespace-pre-wrap rounded-xl bg-slate-950 p-4 text-xs leading-5 text-slate-100">{JSON.stringify(value, null, 2)}</pre>; }

export default function AIToolsDashboard() {
  const [prompt, setPrompt] = useState("Create a social media post about our new AI assistant.");
  const [workflowId, setWorkflowId] = useState("full_pipeline");
  const [history, setHistory] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [showConfig, setShowConfig] = useState(true);
  const [showPayload, setShowPayload] = useState(true);
  const [executionMode, setExecutionMode] = useState("simulation");
  const [config, setConfig] = useState(defaultConfig);
  const [importText, setImportText] = useState("");
  const [notice, setNotice] = useState("");
  const timeoutRef = useRef(null);
  const selectedWorkflow = useMemo(() => getWorkflow(workflowId), [workflowId]);
  const configuredServices = useMemo(() => getConfiguredServices(config), [config]);
  const missingServices = useMemo(() => getMissingServices(selectedWorkflow, config), [selectedWorkflow, config]);
  const previewPayload = useMemo(() => buildRequestPayload(prompt.trim() || "Your request", selectedWorkflow, executionMode), [prompt, selectedWorkflow, executionMode]);
  const exportState = useMemo(() => ({ version: 1, exportedAt: new Date().toISOString(), workflowId, executionMode, config, history }), [workflowId, executionMode, config, history]);
  useEffect(() => () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); }, []);
  const updateConfig = (key, value) => setConfig((current) => ({ ...current, [key]: value }));
  const applyTemplate = (template) => { setPrompt(template.prompt); setWorkflowId(template.workflowId); setNotice(`Loaded template: ${template.name}`); };
  const handleRun = () => { const trimmedPrompt = prompt.trim(); if (!trimmedPrompt || isRunning) return; setIsRunning(true); setNotice(""); timeoutRef.current = setTimeout(() => { const result = runWorkflowSimulation(trimmedPrompt, workflowId, config, executionMode); setHistory((items) => [result, ...items]); setIsRunning(false); timeoutRef.current = null; setNotice(`Workflow completed: ${result.status}`); }, 700); };
  const handleImport = () => { try { const parsed = JSON.parse(importText); if (!parsed || typeof parsed !== "object") throw new Error("Import data must be a JSON object."); if (parsed.config) setConfig({ ...defaultConfig, ...parsed.config }); if (typeof parsed.workflowId === "string") setWorkflowId(getWorkflow(parsed.workflowId).id); if (parsed.executionMode === "live" || parsed.executionMode === "simulation") setExecutionMode(parsed.executionMode); if (Array.isArray(parsed.history)) setHistory(parsed.history); setNotice("Import completed."); } catch (error) { setNotice(error instanceof Error ? error.message : "Import failed."); } };
  const clearHistory = () => { setHistory([]); setNotice("History cleared."); };

  return <div className="min-h-screen bg-slate-50 p-6 text-slate-950"><div className="mx-auto max-w-7xl space-y-6"><header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"><div><p className="text-sm font-medium text-slate-500">AI Tools Control Panel</p><h1 className="text-3xl font-bold tracking-tight md:text-4xl">Deploy your AI stack from one dashboard</h1><p className="mt-2 max-w-2xl text-slate-600">Route tasks across ChatGPT, Claude, Zapier, and your memory layer without putting API keys in the browser.</p></div><div className="flex flex-col gap-2 sm:flex-row"><Button variant="outline" className="px-5 py-3" onClick={() => setShowPayload((current) => !current)}><Icon name="terminal" className="mr-2 h-4 w-4" /> {showPayload ? "Hide Payload" : "Show Payload"}</Button><Button className="px-5 py-3" onClick={() => setShowConfig((current) => !current)}><Icon name="settings" className="mr-2 h-4 w-4" /> {showConfig ? "Hide Setup" : "Show Setup"}</Button></div></header>{notice ? <div className="rounded-2xl bg-slate-900 p-4 text-sm text-white">{notice}</div> : null}<section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{tools.map((tool) => { const isReady = isToolConfigured(tool, config); return <Card key={tool.id} className="h-full border-0"><CardContent className="space-y-4 p-5"><div className="flex items-start justify-between gap-3"><div className="rounded-2xl bg-slate-100 p-3"><Icon name={tool.icon} className="h-6 w-6" /></div><div className="flex items-center gap-1 text-xs font-medium text-slate-500"><Icon name={isReady ? "check" : "alert"} className="h-4 w-4" /><span>{isReady ? "Ready" : "Needs setup"}</span></div></div><div><h2 className="text-lg font-semibold">{tool.name}</h2><p className="text-sm font-medium text-slate-500">{tool.role}</p></div><p className="text-sm leading-6 text-slate-600">{tool.description}</p>{!tool.required ? <p className="text-xs text-slate-500">Optional: empty value keeps this step simulated.</p> : null}</CardContent></Card>; })}</section><section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]"><Card className="border-0"><CardContent className="space-y-5 p-6"><div className="flex items-center gap-2"><Icon name="template" className="h-5 w-5" /><h2 className="text-xl font-semibold">Workflow templates</h2></div><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">{templates.map((template) => <button type="button" key={template.id} onClick={() => applyTemplate(template)} className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:bg-slate-100"><div className="font-semibold">{template.name}</div><div className="mt-1 text-xs text-slate-500">{getWorkflow(template.workflowId).name}</div><div className="mt-2 text-sm leading-5 text-slate-600">{template.prompt}</div></button>)}</div></CardContent></Card>{showPayload ? <Card className="border-0"><CardContent className="space-y-5 p-6"><div className="flex items-center justify-between gap-3"><div className="flex items-center gap-2"><Icon name="terminal" className="h-5 w-5" /><h2 className="text-xl font-semibold">Request payload preview</h2></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">{executionMode}</span></div><JsonBlock value={previewPayload} /></CardContent></Card> : null}</section>{showConfig ? <Card className="border-0"><CardContent className="space-y-5 p-6"><div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between"><div><h2 className="text-xl font-semibold">Setup</h2><p className="text-sm text-slate-500">Use backend routes here. Put real OpenAI, Anthropic, Notion, Drive, and Zapier secrets in server environment variables.</p></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">{configuredServices} of {tools.length} ready</span></div><div className="grid gap-4 md:grid-cols-2">{tools.map((tool) => <ConfigInput key={tool.id} id={tool.setupKey} label={`${tool.setupLabel}${tool.required ? "" : " (optional)"}`} value={config[tool.setupKey] || ""} placeholder={tool.setupPlaceholder} onChange={(value) => updateConfig(tool.setupKey, value)} />)}</div></CardContent></Card> : null}<main className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr]"><Card className="border-0"><CardContent className="space-y-5 p-6"><div className="flex items-center justify-between gap-3"><div className="flex items-center gap-2"><Icon name="play" className="h-5 w-5" /><h2 className="text-xl font-semibold">Run a workflow</h2></div><select value={executionMode} onChange={(event) => setExecutionMode(event.target.value)} className="rounded-2xl border border-slate-200 bg-white p-2 text-sm outline-none focus:border-slate-400"><option value="simulation">Simulation</option><option value="live">Live-ready</option></select></div><div className="space-y-2"><label htmlFor="workflow" className="text-sm font-medium text-slate-700">Choose workflow</label><select id="workflow" value={workflowId} onChange={(event) => setWorkflowId(event.target.value)} className="w-full rounded-2xl border border-slate-200 bg-white p-3 text-sm outline-none focus:border-slate-400">{workflows.map((workflow) => <option key={workflow.id} value={workflow.id}>{workflow.name} - {formatRoute(workflow.route)}</option>)}</select><p className="text-sm text-slate-500">{selectedWorkflow.description}</p></div><div className="rounded-2xl bg-slate-100 p-4 text-sm text-slate-600">{missingServices.length === 0 ? <span>This workflow is ready. Required backend routes are configured.</span> : <span>This workflow needs setup: {missingServices.map((toolId) => getTool(toolId).name).join(", ")}.</span>}</div><div className="space-y-2"><label htmlFor="request" className="text-sm font-medium text-slate-700">Your request</label><textarea id="request" value={prompt} onChange={(event) => setPrompt(event.target.value)} rows={8} className="w-full resize-none rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-6 outline-none focus:border-slate-400" placeholder="Describe what you want the AI tools to do..." /></div><div className="flex flex-col gap-3 sm:flex-row"><Button onClick={handleRun} disabled={isRunning || !prompt.trim()} className="px-5 py-3"><Icon name="play" className="mr-2 h-4 w-4" /> {isRunning ? "Running..." : "Run Workflow"}</Button><Button variant="outline" className="px-5 py-3" onClick={clearHistory}><Icon name="history" className="mr-2 h-4 w-4" /> Clear History</Button></div></CardContent></Card><Card className="border-0"><CardContent className="space-y-5 p-6"><div className="flex items-center justify-between gap-3"><div className="flex items-center gap-2"><Icon name="history" className="h-5 w-5" /><h2 className="text-xl font-semibold">Run history</h2></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">Tests {testsPassed ? "passed" : "failed"}</span></div>{history.length === 0 ? <div className="rounded-2xl bg-slate-100 p-5 text-sm leading-6 text-slate-600">No workflows have run yet. Start with the default prompt or enter your own request.</div> : <div className="space-y-4">{history.map((item) => <div key={item.id} className="rounded-2xl border border-slate-200 bg-white p-4"><div className="flex items-start justify-between gap-3"><div><h3 className="font-semibold">{item.workflow}</h3><p className="text-xs text-slate-500">{item.createdAt}</p></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">{item.status}</span></div><p className="mt-3 line-clamp-2 text-sm text-slate-500">{item.prompt}</p><div className="mt-3 space-y-2">{item.steps.map((step) => <div key={step.id} className="rounded-xl bg-slate-100 p-3 text-xs text-slate-600"><div className="flex items-center justify-between gap-3 font-medium text-slate-800"><span>{step.toolName}</span><span>{step.mode}</span></div><p className="mt-1">{step.message}</p></div>)}</div><div className="mt-3 rounded-xl bg-slate-50 p-3"><div className="mb-2 text-xs font-semibold text-slate-700">Execution logs</div><div className="space-y-1">{item.logs.map((log) => <div key={log.id} className="text-xs text-slate-600">[{log.time}] {log.text}</div>)}</div></div><pre className="mt-3 whitespace-pre-wrap rounded-xl bg-slate-950 p-4 text-xs leading-5 text-slate-100">{item.output}</pre></div>)}</div>}</CardContent></Card></main><section className="grid gap-6 lg:grid-cols-2"><Card className="border-0"><CardContent className="space-y-4 p-6"><div className="flex items-center gap-2"><Icon name="download" className="h-5 w-5" /><h2 className="text-xl font-semibold">Export state</h2></div><JsonBlock value={exportState} /></CardContent></Card><Card className="border-0"><CardContent className="space-y-4 p-6"><div className="flex items-center gap-2"><Icon name="upload" className="h-5 w-5" /><h2 className="text-xl font-semibold">Import state</h2></div><textarea value={importText} onChange={(event) => setImportText(event.target.value)} rows={10} className="w-full resize-none rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-6 outline-none focus:border-slate-400" placeholder="Paste exported JSON here..." /><Button onClick={handleImport} disabled={!importText.trim()}><Icon name="upload" className="mr-2 h-4 w-4" /> Import JSON</Button></CardContent></Card></section></div></div>;
}
