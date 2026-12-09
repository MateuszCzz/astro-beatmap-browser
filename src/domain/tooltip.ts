export const TIP_ATTR = "data-tip";
export const TIP_LAZY_ATTR = "data-tip-lazy";
export const TIP_HOLD_ATTR = "data-tip-hold";
export const TIP_SELECTOR = `[${TIP_ATTR}],[${TIP_LAZY_ATTR}]`;

const RESOLVERS = { folded: foldedTip };

export type TipAttrs = Record<typeof TIP_ATTR, string>;
export type HoldAttrs = Record<
    typeof TIP_ATTR | typeof TIP_HOLD_ATTR,
    string
>;
export type LazyKind = keyof typeof RESOLVERS;
export type LazyAttrs = Record<typeof TIP_LAZY_ATTR, LazyKind>;
export type TipKey = keyof typeof TIPS;

export const tipAttrs = (text: string): TipAttrs => ({ [TIP_ATTR]: text });
export const tipText = (title: string, body: string) => `${title}\n${body}`;

const withExtra = (k: TipKey, extra?: string) =>
    extra ? `${TIPS[k]}\n${extra}` : TIPS[k];

export const tip = (k: TipKey, extra?: string): TipAttrs =>
    tipAttrs(withExtra(k, extra));
export const tipHold = (k: TipKey, extra?: string): HoldAttrs => ({
    ...tip(k, extra),
    [TIP_HOLD_ATTR]: "",
});
export const tipLazy = (kind: LazyKind): LazyAttrs => ({
    [TIP_LAZY_ATTR]: kind,
});

export function splitTip(text: string): { title: string; body: string } {
    const nl = text.indexOf("\n");
    return nl < 0
        ? { title: text, body: "" }
        : { title: text.slice(0, nl), body: text.slice(nl + 1) };
}

export function readTip(el: HTMLElement): string | null {
    const stored = el.getAttribute(TIP_ATTR);
    if (stored !== null) return stored;
    const kind = el.getAttribute(TIP_LAZY_ATTR) as LazyKind | null;
    return kind ? (RESOLVERS[kind]?.(el) ?? null) : null;
}

const squash = (s: string | null) => (s ?? "").replace(/\s+/g, " ").trim();

// dynamic tip for truncate strings; title, artist; diff, mapper 
function foldedTip(el: HTMLElement): string | null {
    const kids = Array.from(el.children);
    if (!kids.some((k) => k.scrollWidth > k.clientWidth)) return null;

    const [first, ...rest] = kids.map((k) => squash(k.textContent));
    return rest.length ? tipText(first, rest.join(" ")) : first;
}

export const TIPS = {
    // difficulty params
    sr: "Star rating\nThe game's difficulty rating. More stars, harder.",
    length: "Length\nHow long the map is.",
    bpm: "Beats per minute\nHow fast the song is. Faster means more circles per second.",
    cs: "Circle size\nHow big the circles are. Higher means smaller.",
    ar: "Approach rate\nHow fast circles appear. Higher means less time to react.",
    od: "Overall difficulty\nHow strict the map is. Higher means less room for error.",

    genre: "Genre",
    lang: "Language",
    date: "Ranked date",

    // pp params
    avg: "Net pp gain\nThe pp a typical player gains by setting a play on this map.",
    max: "Max pp\nThe highest pp a player has set on this map.",
    score: "Farm score\nHow rewarding and reliable this map is for gaining pp. For more, see the FAQ.",

    // ratios
    aimbias: "PP breakdown\nWhere the map's difficulty comes from.\nSpaced: the spacing between circles\nDense: the density of circles",
    top25: "In top 25 rate\nHow often a play on this map ends up in a player's top 25.",
    hd: "HD use rate\nHow often players use Hidden when playing this map.",

    // mods
    NM: "NM\nNo Mod",
    HR: "HR\nHard Rock",
    DT: "DT\nDouble Time",
    DTHR: "HR + DT\nHard Rock and Double Time together",

    // tiers
    T1: "Tier 1\nBased on the top 1k players",
    T2: "Tier 2\nBased on 4-digit players",
    T3: "Tier 3\nBased on 5-digit players",
    T4: "Tier 4\nBased on 6-digit players",

    // flags
    HDF: "HD friendly\nPlayers often use Hidden when playing this map.",
    SPACED: "Very spaced\nMost of the difficulty comes from the spacing between circles.",
    DENSE: "Very dense\nMost of the difficulty comes from the density of circles.",
    UNI: "Universal\nA long-standing map played by most of the community, usually with different mods.",
    RS: "Rising Star\nA newer map that is already a reliable way to gain pp.",
    TFAV: "Tier favorite\nA map found in players' top plays more than any other.",
    FPACK: "Farm Pack\nPart of a set that has multiple difficulties good for gaining pp.",

    // buttons
    copy: "Copy map ID",
    copied: "Copied! Paste it in osu! song select or the web map browser.",
    dl: "Open in game",

    // filter bar
    depth: "Tags depth\nHow many of a map's tags count.\nPick that many or fewer: the map's top tags must include all your picks.\nPick more: all of the map's tags must be among your picks.",
    tiers: "Rank tiers\nPlayers split into groups based on rank.\nTier 1: the top players\nTier 2: 4-digit players\nTier 3: 5-digit players\nTier 4: 6-digit players",
    mods: "Mods\nOptional game modifiers that change how a map plays. NM means playing without any.",
    badges: "Badges\nExtra labels marking notable features of maps. Hover a badge for details.",
    badgesTouch: "Badges\nExtra labels marking notable features of maps. Press and hold a badge for details.",

    // navbar
    updated: "Data updated",
    intro: "Introduction\nComing soon",
    login: "Log in with osu!\nComing soon",
} as const;