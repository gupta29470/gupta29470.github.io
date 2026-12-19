/**
 * The Local LLM Studio architecture, drawn to match the Codewalk plate.
 *
 * Every label was read out of local_llm_studio: studio/web (views, variant
 * switch, inspector), studio/serving/studio_server.py (routes, _RequestGate,
 * model_lock, budgets), studio/inference (agent loop, cache, decode),
 * studio/tooling.py (the six read-only tool names), data/store.db (row counts),
 * and colab/README.md plus data/datasets/ecom-lora-v2.1 (5,000 train rows).
 * The benchmark figures in the bottom band (94.6%, 83.8%, 8 -> 2, 10/10,
 * 5-request soak) come from the resume, the site's source of truth for them.
 *
 * The red outline marks the thing worth looking at: the streamed, tool-grounded
 * store answer.
 *
 * Everything below the title is drawing instructions and labels. If the studio
 * changes, this file changes with it.
 */

const routes = [
  { x: 44, w: 128, label: "POST /generate" },
  { x: 180, w: 210, label: "POST /generate/stream · SSE" },
  { x: 398, w: 190, label: "GET /reports/{kind}/{name}" },
  { x: 596, w: 212, label: "GET /stats · /system · /models" },
  { x: 816, w: 142, label: "GET /product/{sku}" },
  { x: 966, w: 216, label: "POST /select · /load · /unload" },
  { x: 1190, w: 86, label: "GET /logs" },
  { x: 1284, w: 122, label: "GET /  (the UI)" },
];

const viewBoxes = [
  { x: 752, title: "Playground", l1: "one prompt, sampling", l2: "no tools" },
  { x: 919, title: "Benchmarks", l1: "TTFT · tok/s · memory", l2: "reports on disk" },
  { x: 1086, title: "System", l1: "models · memory", l2: "capacity, cache state" },
  { x: 1253, title: "Logs", l1: "server events", l2: "GET /logs" },
];

const loop = [
  { cap: "01 · ASK", st: "Question", a: "history compacted to fit", b: "pinned facts survive" },
  { cap: "02 · CALL", st: "Tool call", a: "Gemma emits a call", b: "parse · coerce · fallback" },
  { cap: "03 · ACT", st: "Read-only tools", a: "search_products · get_product", b: "get_order · list_orders · ..." },
  { cap: "04 · OBSERVE", st: "Tool results", a: "back into the context", b: "trim to the token budget" },
];

export function LocalLlmStudioArchitecture({
  className,
  compact,
}: {
  className?: string;
  /** Scale the whole drawing down instead of holding a readable width. */
  compact?: boolean;
}) {
  return (
    <div className={`lsa-arch-pad${compact ? " is-compact" : ""} ${className ?? ""}`}>
      <style>{`
        .lsa-arch { fill: var(--color-ink); }
        /* Same gutter trick as the other plates: the pan reaches the sheet
           edges, the drawing keeps 32px of air at each end. */
        .lsa-arch-pad { width: 1304px; padding: 0 32px; }
        .lsa-arch-pad.is-compact { width: 100%; padding: 0; }
        .lsa-arch .layer { fill: var(--color-plate); stroke: var(--color-ink); stroke-width: 1.5; }
        .lsa-arch .sub   { fill: var(--color-plate-soft); stroke: var(--color-plate-line); stroke-width: 1; }
        .lsa-arch .flow  { fill: var(--color-plate); stroke: var(--color-ink); stroke-width: 1.25; }
        .lsa-arch .flowq { fill: var(--color-plate-soft); stroke: var(--color-plate-line); stroke-width: 1; }
        .lsa-arch .flowr { fill: var(--color-plate); stroke: var(--color-signal); stroke-width: 1.25; }
        .lsa-arch .ll  { font-family: var(--font-mono); font-size: 11px; font-weight: 500; letter-spacing: 1.8px; text-transform: uppercase; fill: var(--color-ink); }
        .lsa-arch .lls { font-family: var(--font-mono); font-size: 9px; letter-spacing: 1.2px; text-transform: uppercase; fill: var(--color-cool); }
        .lsa-arch .st  { font-family: var(--font-mono); font-size: 11.5px; font-weight: 500; fill: var(--color-ink); }
        .lsa-arch .str { font-family: var(--font-mono); font-size: 11.5px; font-weight: 500; fill: var(--color-signal); }
        .lsa-arch .ss  { font-family: var(--font-mono); font-size: 9.5px; fill: var(--color-cool); }
        .lsa-arch .ssr { font-family: var(--font-mono); font-size: 9.5px; fill: var(--color-signal); }
        .lsa-arch .pill { fill: var(--color-paper); stroke: var(--color-plate-line); stroke-width: 1; }
        .lsa-arch .pt  { font-family: var(--font-mono); font-size: 9.5px; fill: var(--color-ink); }
        .lsa-arch .ln  { stroke: var(--color-ink); stroke-width: 1.5; fill: none; marker-end: url(#lsa-ar); }
        .lsa-arch .lnr { stroke: var(--color-signal); stroke-width: 1.5; fill: none; marker-end: url(#lsa-arr); }
        .lsa-arch .lne { stroke: var(--color-cool); stroke-width: 1; fill: none; stroke-dasharray: 4 3; marker-end: url(#lsa-arc); }
        .lsa-arch .cap  { font-family: var(--font-mono); font-size: 9px; letter-spacing: 1px; fill: var(--color-cool); }
        .lsa-arch .capr { font-family: var(--font-mono); font-size: 9px; letter-spacing: 1px; fill: var(--color-signal); }
      `}</style>

      <svg
        viewBox="0 0 1440 1388"
        className="lsa-arch block h-auto w-full"
        style={compact ? undefined : { minWidth: "1240px" }}
        role="img"
        aria-label="Local LLM Studio architecture: a vanilla JS browser UI over a FastAPI server, with an admission gate and single-writer model lock, two request paths (Base general chat and the Finetuned store agent loop over six read-only SQLite tools), an MLX inference core with a KV prefix cache and lazy-loaded LoRA variant, the local state on disk, and the training and evaluation loop. The streamed store answer is outlined in red."
      >
        <defs>
          <marker
            id="lsa-ar"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--color-ink)" />
          </marker>
          <marker
            id="lsa-arr"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--color-signal)" />
          </marker>
          <marker
            id="lsa-arc"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--color-cool)" />
          </marker>
        </defs>

        {/* ── 1 · Browser UI ───────────────────────────────────────────── */}
        <rect className="layer" x={24} y={24} width={1392} height={136} />
        <text className="ll" x={44} y={52}>
          Browser UI
        </text>
        <text className="lls" x={170} y={52}>
          vanilla HTML/CSS/JS · no build step · local ECharts + Anime.js · self-hosted fonts
        </text>

        <rect className="sub" x={40} y={64} width={700} height={84} />
        <text className="st" x={54} y={86}>
          Chat
        </text>
        <text className="ss" x={54} y={104}>
          variant switch: Base · general | Finetuned · store
        </text>
        <text className="ss" x={54} y={120}>
          streamed Markdown · tool trace · product cards · stop
        </text>
        <text className="ss" x={54} y={136}>
          inspector: TTFT · tokens · tok/s · memory · prefix-cache reuse
        </text>

        {viewBoxes.map((view) => (
          <g key={view.title}>
            <rect className="sub" x={view.x} y={64} width={157} height={84} />
            <text className="st" x={view.x + 12} y={86}>
              {view.title}
            </text>
            <text className="ss" x={view.x + 12} y={104}>
              {view.l1}
            </text>
            <text className="ss" x={view.x + 12} y={120}>
              {view.l2}
            </text>
          </g>
        ))}

        <path className="ln" d="M 390 160 L 390 184" />

        {/* ── 2 · FastAPI server ───────────────────────────────────────── */}
        <rect className="layer" x={24} y={188} width={1392} height={172} />
        <text className="ll" x={44} y={216}>
          FastAPI server
        </text>
        <text className="lls" x={230} y={216}>
          studio/serving/studio_server.py · one local process
        </text>

        {routes.map((route) => (
          <g key={route.label}>
            <rect className="pill" x={route.x} y={228} width={route.w} height={26} />
            <text className="pt" x={route.x + 10} y={245}>
              {route.label}
            </text>
          </g>
        ))}

        <rect className="sub" x={44} y={266} width={462} height={78} />
        <text className="st" x={58} y={288}>
          _RequestGate
        </text>
        <text className="ss" x={58} y={306}>
          5 active generations · 10 waiting · 30s timeout
        </text>
        <text className="ss" x={58} y={322}>
          over the limit: 429, never a pile-up
        </text>

        <rect className="sub" x={520} y={266} width={410} height={78} />
        <text className="st" x={534} y={288}>
          model_lock
        </text>
        <text className="ss" x={534} y={306}>
          one MLX writer for every forward pass
        </text>
        <text className="ss" x={534} y={322}>
          held for the whole streamed response
        </text>

        <rect className="sub" x={944} y={266} width={452} height={78} />
        <text className="st" x={958} y={288}>
          Request budget
        </text>
        <text className="ss" x={958} y={306}>
          26,214 tokens = 131,072 / 5 · prompt + output
        </text>
        <text className="ss" x={958} y={322}>
          max 10,240 output · tool turns cap at 1,024 new
        </text>

        <path className="ln" d="M 240 360 L 240 382" />
        <path className="ln" d="M 926 360 L 926 382" />

        {/* ── 3 · Request paths ────────────────────────────────────────── */}
        <rect className="layer" x={24} y={384} width={1392} height={352} />
        <text className="ll" x={44} y={412}>
          Request paths
        </text>
        <text className="lls" x={196} y={412}>
          two engines behind one interface
        </text>

        {/* Base · general */}
        <rect className="flowq" x={40} y={424} width={400} height={296} />
        <text className="cap" x={56} y={446}>
          Base · general
        </text>
        <text className="st" x={56} y={466}>
          No adapter
        </text>
        <text className="ss" x={56} y={486}>
          the 4-bit Gemma 4 E4B checkpoint
        </text>
        <text className="ss" x={56} y={502}>
          chat only: no store tools, no grounding
        </text>
        <text className="cap" x={56} y={530}>
          Same path
        </text>
        <rect className="sub" x={56} y={538} width={368} height={50} />
        <text className="st" x={68} y={558}>
          prompt → budget check
        </text>
        <text className="ss" x={68} y={574}>
          chat template · encode · 26,214-token gate
        </text>
        <path className="ln" d="M 240 588 L 240 608" />
        <rect className="sub" x={56} y={612} width={368} height={50} />
        <text className="st" x={68} y={632}>
          stream → SSE
        </text>
        <text className="ss" x={68} y={648}>
          token deltas through the same transport
        </text>
        <text className="cap" x={56} y={682}>
          Evaluation control
        </text>
        <text className="ss" x={56} y={698}>
          --base-tools gives Base the same prompt and six tools
        </text>

        {/* Finetuned · store */}
        <rect className="flow" x={452} y={424} width={948} height={296} />
        <text className="cap" x={468} y={446}>
          Finetuned · store
        </text>
        <text className="st" x={468} y={466}>
          Agent loop
        </text>
        <text className="ss" x={468} y={484}>
          run_tool_turn · model-driven calls, greedy decode · max_tool_groups = 4
        </text>

        {loop.map((step, i) => {
          const x = 468 + i * 234;
          return (
            <g key={step.cap}>
              <rect className="sub" x={x} y={494} width={214} height={86} />
              <text className="cap" x={x + 14} y={512}>
                {step.cap}
              </text>
              <text className="st" x={x + 14} y={532}>
                {step.st}
              </text>
              <text className="ss" x={x + 14} y={550}>
                {step.a}
              </text>
              <text className="ss" x={x + 14} y={566}>
                {step.b}
              </text>
            </g>
          );
        })}

        <path className="ln" d="M 682 537 L 700 537" />
        <path className="ln" d="M 916 537 L 934 537" />
        <path className="ln" d="M 1150 537 L 1168 537" />
        <path className="ln" d="M 1277 580 L 1277 596 L 809 596 L 809 582" />
        <text className="ss" x={1043} y={614} textAnchor="middle">
          repeat, up to 4 tool groups
        </text>
        <path className="ln" d="M 1362 580 L 1362 620" />

        <rect className="flowr" x={468} y={622} width={450} height={90} />
        <text className="capr" x={482} y={642}>
          Answer, streamed
        </text>
        <text className="str" x={482} y={662}>
          SSE → Chat
        </text>
        <text className="ssr" x={482} y={680}>
          delta tokens, tool trace, product cards
        </text>
        <text className="ssr" x={482} y={696}>
          stop control · inspector telemetry
        </text>

        <rect className="sub" x={934} y={622} width={450} height={90} />
        <text className="cap" x={948} y={642}>
          Tools, read-only
        </text>
        <text className="st" x={948} y={662}>
          Six SQLite functions
        </text>
        <text className="ss" x={948} y={680}>
          search_products · get_product · get_order
        </text>
        <text className="ss" x={948} y={696}>
          list_orders · get_customer · list_refunds
        </text>

        <path className="ln" d="M 240 736 L 240 758" />
        <path className="ln" d="M 926 736 L 926 758" />

        {/* ── 4 · Inference core ───────────────────────────────────────── */}
        <rect className="layer" x={24} y={760} width={1392} height={256} />
        <text className="ll" x={44} y={788}>
          Inference core
        </text>
        <text className="lls" x={200} y={788}>
          studio/inference · studio/models · MLX on Apple Silicon
        </text>

        <rect className="flow" x={44} y={800} width={330} height={184} />
        <text className="cap" x={58} y={822}>
          Decode
        </text>
        <text className="st" x={58} y={842}>
          CachedEngine
        </text>
        <text className="ss" x={58} y={862}>
          MLX forward with a KV cache
        </text>
        <text className="ss" x={58} y={878}>
          prefill the prompt, then one token
        </text>
        <text className="ss" x={58} y={894}>
          4-bit weights + rank-8 LoRA
        </text>
        <text className="ss" x={58} y={910}>
          greedy for tool calls, sampled otherwise
        </text>

        <rect className="flow" x={388} y={800} width={330} height={184} />
        <text className="cap" x={402} y={822}>
          Reuse
        </text>
        <text className="st" x={402} y={842}>
          PrefixCache
        </text>
        <text className="ss" x={402} y={862}>
          LRU of KV caches keyed by tokens
        </text>
        <text className="ss" x={402} y={878}>
          warm system + tools prefix at startup
        </text>
        <text className="ss" x={402} y={894}>
          clone → trim → reuse between groups
        </text>
        <text className="ss" x={402} y={910}>
          hits · misses · cached tokens reported
        </text>

        <rect className="flowq" x={732} y={800} width={330} height={184} />
        <text className="cap" x={746} y={822}>
          Lazy load
        </text>
        <text className="st" x={746} y={842}>
          Two engines
        </text>
        <text className="ss" x={746} y={862}>
          base checkpoint at startup
        </text>
        <text className="ss" x={746} y={878}>
          LoRA engine on first use (--lazy)
        </text>
        <text className="ss" x={746} y={894}>
          about 4.2 GB less at startup
        </text>
        <text className="ss" x={746} y={910}>
          about 8.5 GB with both loaded
        </text>

        <rect className="flow" x={1076} y={800} width={330} height={184} />
        <text className="cap" x={1090} y={822}>
          Telemetry
        </text>
        <text className="st" x={1090} y={842}>
          Per-turn inspector
        </text>
        <text className="ss" x={1090} y={862}>
          TTFT · tokens · tok/s · total
        </text>
        <text className="ss" x={1090} y={878}>
          requests · memory · peak memory
        </text>
        <text className="ss" x={1090} y={894}>
          prefix cache: hits · misses · reused
        </text>
        <text className="ss" x={1090} y={910}>
          response-throughput sparkline
        </text>

        <text className="ss" x={44} y={1004}>
          Inference and retrieval stay on the machine; product images come from the DummyJSON CDN.
        </text>

        <path className="ln" d="M 240 1016 L 240 1038" />
        <path className="ln" d="M 926 1016 L 926 1038" />

        {/* ── 5 · State on disk ────────────────────────────────────────── */}
        <rect className="layer" x={24} y={1040} width={1392} height={152} />
        <text className="ll" x={44} y={1068}>
          State on disk
        </text>
        <text className="lls" x={190} y={1068}>
          local-first · no network for inference or retrieval
        </text>

        <rect className="sub" x={44} y={1080} width={330} height={96} />
        <text className="st" x={58} y={1102}>
          SQLite · data/store.db
        </text>
        <text className="ss" x={58} y={1122}>
          594 products · 800 orders · 1,182 reviews
        </text>
        <text className="ss" x={58} y={1138}>
          300 customers · 250 refunds · 238 categories
        </text>
        <text className="ss" x={58} y={1154}>
          read-only queries · store-rebuild from data/sources
        </text>

        <rect className="sub" x={388} y={1080} width={330} height={96} />
        <text className="st" x={402} y={1102}>
          models/
        </text>
        <text className="ss" x={402} y={1122}>
          pretrained/gemma-4-e4b-it-4bit
        </text>
        <text className="ss" x={402} y={1138}>
          finetuned/&lt;ACTIVE_ADAPTER&gt; · rank 8
        </text>
        <text className="ss" x={402} y={1154}>
          ecom-lora-v2.1-colab-full
        </text>

        <rect className="sub" x={732} y={1080} width={330} height={96} />
        <text className="st" x={746} y={1102}>
          reports/
        </text>
        <text className="ss" x={746} y={1122}>
          benchmark + evaluation output
        </text>
        <text className="ss" x={746} y={1138}>
          TTFT · tok/s · memory · routing
        </text>
        <text className="ss" x={746} y={1154}>
          written by the benchmark runners
        </text>

        <rect className="sub" x={1076} y={1080} width={330} height={96} />
        <text className="st" x={1090} y={1102}>
          data/datasets/ecom-lora-v2.1/
        </text>
        <text className="ss" x={1090} y={1122}>
          train.jsonl · 5,000 training rows
        </text>
        <text className="ss" x={1090} y={1138}>
          validation.jsonl · 1,000 rows
        </text>
        <text className="ss" x={1090} y={1154}>
          colab/ QLoRA notebook + MLX converter
        </text>

        <path className="ln" d="M 240 1192 L 240 1214" />
        <path className="ln" d="M 926 1192 L 926 1214" />

        {/* ── 6 · Trained and measured ─────────────────────────────────── */}
        <rect className="layer" x={24} y={1216} width={1392} height={152} />
        <text className="ll" x={44} y={1244}>
          Trained and measured
        </text>
        <text className="lls" x={250} y={1244}>
          the numbers on the page come from here
        </text>

        <rect className="sub" x={44} y={1256} width={400} height={96} />
        <text className="st" x={58} y={1278}>
          5,000 SFT examples → rank-8 QLoRA
        </text>
        <text className="ss" x={58} y={1298}>
          Colab fine-tune → MLX adapter conversion
        </text>
        <text className="ss" x={58} y={1314}>
          models/finetuned/&lt;ACTIVE_ADAPTER&gt;
        </text>
        <text className="ss" x={58} y={1330}>
          rank 8 · 4-bit base checkpoint
        </text>

        <rect className="sub" x={458} y={1256} width={480} height={96} />
        <text className="st" x={472} y={1278}>
          40-prompt fresh-chat benchmark
        </text>
        <text className="ss" x={472} y={1298}>
          94.6% (35/37) Finetuned · store
        </text>
        <text className="ss" x={472} y={1314}>
          83.8% tool-enabled Base control
        </text>
        <text className="ss" x={472} y={1330}>
          failures 8 → 2 of 37 through runtime fixes, no retraining
        </text>

        <rect className="sub" x={952} y={1256} width={458} height={96} />
        <text className="st" x={966} y={1278}>
          10/10 integration checks · 5-request concurrency soak
        </text>
        <text className="ss" x={966} y={1298}>
          18/18 store-eval routing and search
        </text>
        <text className="ss" x={966} y={1314}>
          benchmarks: TTFT · phases · throughput · memory
        </text>
        <text className="ss" x={966} y={1330}>
          cache benchmark: prefix reuse vs prefill
        </text>
      </svg>
    </div>
  );
}
