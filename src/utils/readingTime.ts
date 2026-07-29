const HANGUL = /[ᄀ-ᇿ㄰-㆏가-힣]/g;

/** Estimate reading time in minutes for mixed Korean/English markdown. */
export function readingTime(markdown: string): number {
    const text = markdown
        .replace(/```[\s\S]*?```/g, " ")
        .replace(/`[^`]*`/g, " ")
        .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
        .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(/^---[\s\S]*?---/, " ");

    const hangulChars = (text.match(HANGUL) ?? []).length;
    const words = text
        .replace(HANGUL, " ")
        .split(/\s+/)
        .filter((w) => /\w/.test(w)).length;

    return Math.max(1, Math.round(hangulChars / 500 + words / 200));
}
