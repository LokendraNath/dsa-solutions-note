function isAnagram(s: string, t: string): boolean {
    if (s.length != t.length) return false
    const sar = s.split("").sort().join("");
    const tar = t.split("").sort().join("");
    if( sar == tar) return true
    else return false
};
