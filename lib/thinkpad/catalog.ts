import type { Lang } from "@/lib/navigation";

export type ShowcaseKind = "module" | "lab" | "tool";
export type KindFilter = "all" | ShowcaseKind;

export interface ShowcaseCardItem {
  id: string;
  kind: ShowcaseKind;
  href: string;
  title: { vi: string; en: string };
  tag: { vi: string; en: string };
  summary: { vi: string; en: string };
  specLine: string;
  ctaLabel: { vi: string; en: string };
  details: {
    vi: string[];
    en: string[];
  };
}

export const SHOWCASE_ITEMS: ReadonlyArray<ShowcaseCardItem> = [
  {
    id: "digital-verilog",
    kind: "module",
    href: "#/learn/binary",
    title: {
      vi: "Nền tảng số & Verilog",
      en: "Digital Logic & Verilog",
    },
    tag: { vi: "MODULE 01–02", en: "MODULES 01–02" },
    summary: {
      vi: "Từ nhị phân, cổng logic cơ bản đến mạch tổ hợp, MUX và biểu thức RTL đầu tiên.",
      en: "From binary representation and logic gates to combinational MUX circuits and RTL.",
    },
    specLine: "COMBINATIONAL · GATES · MUX · VERILOG",
    ctaLabel: { vi: "Học module này", en: "Open module" },
    details: {
      vi: [
        "Hiểu bit, đại số Boolean và mạch cộng nửa / cộng toàn phần.",
        "Phân biệt dây nối liên tục assign với khối always_comb.",
        "Chạy mô phỏng trực tiếp trên trình duyệt để quan sát dạng sóng.",
      ],
      en: [
        "Understand bit weights, Boolean algebra, and half/full adders.",
        "Distinguish continuous assign nets from always_comb blocks.",
        "Run live browser simulation to inspect signal waveforms.",
      ],
    },
  },
  {
    id: "rtl-fsm",
    kind: "module",
    href: "#/learn/dff",
    title: {
      vi: "Mạch tuần tự, FSM & Timing",
      en: "Sequential RTL, FSM & Timing",
    },
    tag: { vi: "MODULE 03–04", en: "MODULES 03–04" },
    summary: {
      vi: "D Flip-Flop, thanh ghi, máy trạng thái FSM, setup/hold time và tối ưu PPA.",
      en: "D Flip-Flops, registers, finite-state machines, setup/hold timing, and PPA.",
    },
    specLine: "DFF · FSM · SETUP/HOLD · PPA",
    ctaLabel: { vi: "Xem bài học", en: "Inspect lessons" },
    details: {
      vi: [
        "Thiết kế mạch đếm, thanh ghi dịch và máy trạng thái Moore/Mealy.",
        "Nắm vững phép gán non-blocking <= trong khối always_ff.",
        "Phân tích setup time, hold time và đánh đổi công suất - hiệu năng - diện tích.",
      ],
      en: [
        "Build counters, shift registers, and Moore/Mealy finite-state machines.",
        "Master non-blocking <= assignments inside always_ff blocks.",
        "Analyze setup/hold timing margins and power-performance-area tradeoffs.",
      ],
    },
  },
  {
    id: "floorplan-lab",
    kind: "lab",
    href: "#/physical/floorplan",
    title: {
      vi: "Floorplan Lab (Tương tác)",
      en: "Floorplan Lab (Interactive)",
    },
    tag: { vi: "PHYSICAL DESIGN", en: "PHYSICAL DESIGN" },
    summary: {
      vi: "Tính kích thước die/core, tỷ lệ utilization, bố trí macro, halo, chân I/O và lưới nguồn.",
      en: "Size die/core bounds, adjust utilization, place macros, halos, I/O pins, and power rings.",
    },
    specLine: "DIE/CORE · UTILIZATION · MACRO · POWER GRID",
    ctaLabel: { vi: "Mở Floorplan Lab", en: "Launch Floorplan" },
    details: {
      vi: [
        "Thay đổi utilization và aspect ratio để quan sát die mở rộng tức thì.",
        "Kéo thả hoặc dùng bàn phím di chuyển, xoay macro và phát hiện vi phạm halo.",
        "Hỗ trợ nạp netlist trực tiếp từ code Verilog bạn viết ở Playground.",
      ],
      en: [
        "Tune utilization and aspect ratio to resize die and core dynamically.",
        "Move and rotate macros via pointer or keyboard with live halo DRC checks.",
        "Synthesize your own RTL code into macros and rows via WASM worker.",
      ],
    },
  },
  {
    id: "placement-lab",
    kind: "lab",
    href: "#/physical/placement",
    title: {
      vi: "Placement Lab & Legalization",
      en: "Placement Lab & Legalization",
    },
    tag: { vi: "PHYSICAL DESIGN", en: "PHYSICAL DESIGN" },
    summary: {
      vi: "So sánh Force-Directed và Simulated Annealing, đo HPWL, chồng lấn và legalize theo hàng.",
      en: "Compare Force-Directed vs Simulated Annealing, minimize HPWL, and legalize rows.",
    },
    specLine: "HPWL · FORCE-DIRECTED · SIM. ANNEALING · TETRIS",
    ctaLabel: { vi: "Mở Placement Lab", en: "Launch Placement" },
    details: {
      vi: [
        "Quan sát từng vòng lặp tối ưu nửa chu vi bao dây (HPWL).",
        "So sánh song song hai thuật toán với cùng hạt giống ngẫu nhiên (seed).",
        "Legalize cell về đúng hàng/site chuẩn mà không còn chồng lấn.",
      ],
      en: [
        "Step through iteration history to watch wirelength HPWL converge.",
        "Compare two placement engines side-by-side from identical seeds.",
        "Legalize standard cells cleanly onto discrete site grids.",
      ],
    },
  },
  {
    id: "routing-lab",
    kind: "lab",
    href: "#/physical/routing",
    title: {
      vi: "Routing Lab & DRC (M1–M4)",
      en: "Routing Lab & DRC (M1–M4)",
    },
    tag: { vi: "PHYSICAL DESIGN", en: "PHYSICAL DESIGN" },
    summary: {
      vi: "Định tuyến Lee BFS / A*, rip-up & reroute giảm overflow GCell, kèm chế độ tự đi dây tay.",
      en: "Lee BFS & A* routing, rip-up & reroute for zero overflow, plus manual routing mode.",
    },
    specLine: "BFS/A* · GCELL OVERFLOW · VIA · DRC",
    ctaLabel: { vi: "Mở Routing Lab", en: "Launch Routing" },
    details: {
      vi: [
        "Hiển thị rõ từng lớp kim loại M1–M4 bằng cả màu và nét đứt khác nhau.",
        "Kiểm tra short và khoảng cách tối thiểu (DRC) trên lưới định tuyến.",
        "Chinh phục thử thách 100% net nối xong với overflow = 0.",
      ],
      en: [
        "Render M1–M4 metal layers with distinct hues and dash patterns.",
        "Verify short-circuit and minimum-spacing DRC rules interactively.",
        "Solve routing challenges to reach 100% routed nets with zero overflow.",
      ],
    },
  },
  {
    id: "wasm-toolchain",
    kind: "tool",
    href: "#/lab",
    title: {
      vi: "Icarus Verilog & Yosys WASM",
      en: "Icarus Verilog & Yosys WASM",
    },
    tag: { vi: "CÔNG CỤ CỤC BỘ", en: "LOCAL TOOLCHAIN" },
    summary: {
      vi: "Biên dịch SystemVerilog, mô phỏng waveform VCD và tổng hợp sơ đồ mạch ngay tại trình duyệt.",
      en: "Compile SystemVerilog, simulate VCD waveforms, and synthesize gate schematics locally.",
    },
    specLine: "SV 2012 · VCD WAVE · NETLISTSVG · 0 SERVER",
    ctaLabel: { vi: "Mở Playground", en: "Open Playground" },
    details: {
      vi: [
        "Không cần cài đặt công cụ nặng hay gửi mã nguồn lên máy chủ.",
        "Xuất tệp dump.vcd, xem netlist JSON và sơ đồ cổng logic trực quan.",
        "Chia sẻ nhanh đoạn mạch qua hash URL hoặc khôi phục code mẫu.",
      ],
      en: [
        "Zero installation required; Verilog runs inside WebAssembly on your device.",
        "Download dump.vcd waveforms, inspect JSON netlists, and view schematics.",
        "Share circuits cleanly via encoded URL hashes or reset starter templates.",
      ],
    },
  },
];

export function filterShowcaseItems(
  items: ReadonlyArray<ShowcaseCardItem>,
  options: {
    kind: KindFilter;
    query: string;
  },
): ShowcaseCardItem[] {
  const q = options.query.trim().toLowerCase();
  return items.filter((item) => {
    if (options.kind !== "all" && item.kind !== options.kind) {
      return false;
    }
    if (!q) return true;
    const haystack = [
      item.title.vi,
      item.title.en,
      item.specLine,
      item.summary.vi,
      item.summary.en,
      item.tag.vi,
      item.tag.en,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

export interface FileValidationResult {
  ok: boolean;
  fileName?: string;
  sizeLabel?: string;
  kind?: "verilog" | "image" | "config";
  error?: { vi: string; en: string };
}

export function validateVlsiInputFile(file: {
  name: string;
  size: number;
  type: string;
}): FileValidationResult {
  const maxBytes = 10 * 1024 * 1024;
  if (file.size <= 0) {
    return {
      ok: false,
      error: {
        vi: "Tệp rỗng (0 byte). Hãy chọn mã Verilog (.sv/.v), cấu hình JSON hoặc ảnh thiết bị hợp lệ.",
        en: "Empty file (0 bytes). Choose a valid Verilog (.sv/.v), JSON config, or device image.",
      },
    };
  }
  if (file.size > maxBytes) {
    return {
      ok: false,
      error: {
        vi: "Tệp vượt quá giới hạn 10 MB.",
        en: "File exceeds the 10 MB limit.",
      },
    };
  }
  const lower = file.name.toLowerCase();
  const isVerilog = /\.(sv|v|vh|svh)$/i.test(lower);
  const isImage =
    file.type.startsWith("image/") ||
    /\.(png|jpe?g|webp|avif)$/i.test(lower);
  const isConfig =
    file.type === "application/json" || /\.(json|txt|cfg)$/i.test(lower);

  if (!isVerilog && !isImage && !isConfig) {
    return {
      ok: false,
      error: {
        vi: `Định dạng "${file.name}" chưa hỗ trợ. Chỉ nhận .sv, .v, JSON hoặc PNG/JPG/WEBP.`,
        en: `Unsupported format "${file.name}". Accepted: .sv, .v, JSON, or PNG/JPG/WEBP.`,
      },
    };
  }

  const sizeLabel =
    file.size >= 1024 * 1024
      ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
      : `${Math.max(1, Math.round(file.size / 1024))} KB`;

  return {
    ok: true,
    fileName: file.name,
    sizeLabel,
    kind: isVerilog ? "verilog" : isImage ? "image" : "config",
  };
}

export type { Lang };
