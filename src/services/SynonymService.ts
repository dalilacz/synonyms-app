export class SynonymService {
  private map: Map<string, Set<string>> = new Map();

  linkSynonyms(a: string, b: string): boolean {
    const w1 = a.trim().toLowerCase();
    const w2 = b.trim().toLowerCase();

    if (!w1 || !w2 || w1 === w2) return false;

    this.ensureWord(w1);
    this.ensureWord(w2);

    if (this.map.get(w1)!.has(w2)) {
      return false;
    }

    this.map.get(w1)!.add(w2);
    this.map.get(w2)!.add(w1);

    this.rebuildTransitiveClosure();

    return true;
  }


  getSynonyms(word: string): string[] {
    const key = word.trim().toLowerCase();
    return [...(this.map.get(key) ?? [])];
  }

  getAllWords(): string[] {
    return [...this.map.keys()];
  }

  deleteWord(word: string) {
    const key = word.trim().toLowerCase();
    if (!this.map.has(key)) return;

    this.map.get(key)?.forEach(syn => {
      this.map.get(syn)?.delete(key);
    });

    this.map.delete(key);
  }

  deleteSynonym(word: string, synonym: string) {
    const w = word.trim().toLowerCase();
    const s = synonym.trim().toLowerCase();

    if (!this.map.has(w) || !this.map.has(s)) return;

    this.map.get(w)!.delete(s);
    this.map.get(s)!.delete(w);

  }

  // Rebuilds the synonym graph to ensure transitive relationships
  rebuildTransitiveClosure() {
    const visited = new Set<string>();
    const newMap = new Map<string, Set<string>>();

    for (const word of this.map.keys()) {
      if (visited.has(word)) continue;

      const stack = [word];
      const group = new Set<string>();

      while (stack.length) {
        const current = stack.pop()!;
        if (visited.has(current)) continue;

        visited.add(current);
        group.add(current);

        this.map.get(current)?.forEach(neighbor => {
          if (!visited.has(neighbor)) {
            stack.push(neighbor);
          }
        });
      }

      group.forEach(w => {
        newMap.set(
          w,
          new Set([...group].filter(x => x !== w))
        );
      });
    }

    this.map = newMap;
  }

  // Ensure the word exists in the map before creating synonym relationships
  private ensureWord(word: string) {
    if (!this.map.has(word)) {
      this.map.set(word, new Set());
    }
  }
}
