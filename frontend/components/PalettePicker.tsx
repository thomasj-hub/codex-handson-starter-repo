import { palettePresets } from "@/lib/presets";
import { type Palette } from "@/lib/types";
import clsx from "clsx";

interface PalettePickerProps {
  value: Palette;
  onChange: (palette: Palette) => void;
}

export function PalettePicker({ value, onChange }: PalettePickerProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label>Color palette</label>
        <button
          type="button"
          className="text-sm text-blue-600 hover:underline"
          onClick={() => onChange(palettePresets[0])}
        >
          Reset to preset
        </button>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {palettePresets.map((preset) => (
          <button
            type="button"
            key={preset.name}
            onClick={() => onChange(preset)}
            className={clsx(
              "flex items-center justify-between rounded-xl border px-3 py-3 text-left shadow-sm transition",
              value.type === "preset" && value.name === preset.name
                ? "border-blue-500 ring-2 ring-blue-200"
                : "border-slate-200 hover:border-slate-300"
            )}
          >
            <div>
              <p className="font-semibold">{preset.name}</p>
              <p className="text-xs text-slate-500">{preset.description}</p>
            </div>
            <div className="flex items-center gap-1">
              {preset.colors.map((color) => (
                <span
                  key={color}
                  className="h-6 w-6 rounded-full border border-slate-200"
                  style={{ backgroundColor: color }}
                  aria-label={`${preset.name} swatch ${color}`}
                />
              ))}
            </div>
          </button>
        ))}
      </div>
      <div className="space-y-2">
        <p className="text-sm font-semibold text-slate-800">Custom colors</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {(value.type === "custom" ? value.colors : ["#0ea5e9", "#0f172a"]).map((color, idx) => (
            <input
              key={idx}
              type="text"
              inputMode="text"
              aria-label={`Custom color ${idx + 1}`}
              value={color}
              onChange={(e) => {
                const next = [...(value.type === "custom" ? value.colors : [])];
                next[idx] = e.target.value;
                onChange({ type: "custom", colors: next.filter(Boolean) });
              }}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
              placeholder="#0EA5E9"
            />
          ))}
          <button
            type="button"
            onClick={() => {
              const next = value.type === "custom" ? value.colors : [];
              onChange({ type: "custom", colors: [...next, "#000000"].slice(0, 6) });
            }}
            className="rounded-lg border border-dashed border-slate-300 px-3 py-2 text-sm text-slate-600 hover:border-blue-400"
          >
            + Add color
          </button>
        </div>
      </div>
    </div>
  );
}
