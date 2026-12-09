import { useEffect, useMemo, useState } from "react";
import type { MarketingChannel, MarketingChoice, MarketingPrompt, SavedMarketingChoice } from "@salon/booking";

/**
 * The "keep in touch" boxes (one per channel the salon asks about). They start as the booking system says: unticked,
 * pre-ticked where the salon uses soft opt-in, or as a signed-in customer chose (given or refused) before. Each box's starting state
 * is sent with the answer, because a box left as it was is not the same as one the customer ticked.
 */
export function useMarketingBoxes(prompt: MarketingPrompt | undefined, saved?: SavedMarketingChoice[]) {
  const initial = useMemo(
    () =>
      Object.fromEntries(
        (prompt?.channels ?? []).map((c) => {
          // Only a choice they've made overrides the prompt's own start (e.g. email pre-ticked when booking).
          const own = saved?.find((s) => s.channel === c.channel && s.chosen !== false);
          return [c.channel, own ? own.checked : c.initiallyChecked];
        }),
      ) as Partial<Record<MarketingChannel, boolean>>,
    [prompt, saved],
  );
  const [checked, setChecked] = useState(initial);
  // Signing in part-way (or the profile arriving) starts the boxes again from their own choices.
  useEffect(() => setChecked(initial), [initial]);

  const choices = (): MarketingChoice[] =>
    (prompt?.channels ?? []).map((c) => ({
      channel: c.channel,
      checked: !!checked[c.channel],
      initiallyChecked: !!initial[c.channel],
      noticeVersionId: c.noticeVersionId,
    }));
  const set = (channel: MarketingChannel, on: boolean) => setChecked((s) => ({ ...s, [channel]: on }));
  const changed = (prompt?.channels ?? []).some((c) => !!checked[c.channel] !== !!initial[c.channel]);
  return { prompt, checked, set, choices, changed };
}

/** The boxes, in the booking system's own wording. */
export function MarketingBoxes({
  prompt,
  checked,
  onChange,
  heading = true,
}: {
  prompt: MarketingPrompt;
  checked: Partial<Record<MarketingChannel, boolean>>;
  onChange: (channel: MarketingChannel, on: boolean) => void;
  heading?: boolean;
}) {
  return (
    <fieldset className="space-y-2">
      {heading ? (
        <legend className="text-sm font-medium">
          {prompt.heading} <span className="font-normal text-muted">(optional)</span>
        </legend>
      ) : (
        <legend className="sr-only">{prompt.heading}</legend>
      )}
      <p className="text-sm text-muted">{prompt.body}</p>
      <div className="flex flex-col gap-2">
        {prompt.channels.map((c) => (
          <label key={c.channel} className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              className="h-4 w-4 accent-[var(--color-accent)]"
              checked={!!checked[c.channel]}
              onChange={(e) => onChange(c.channel, e.target.checked)}
            />
            {c.label}
          </label>
        ))}
      </div>
      <p className="text-xs text-muted">{prompt.footnote}</p>
    </fieldset>
  );
}
