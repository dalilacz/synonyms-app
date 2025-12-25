import { SynonymService } from '../SynonymService';

describe('SynonymService', () => {
  let service: SynonymService;

  beforeEach(() => {
    service = new SynonymService();
  });

  test('adds a direct synonym relationship', () => {
    service.linkSynonyms('wash', 'clean');

    expect(service.getSynonyms('wash')).toContain('clean');
    expect(service.getSynonyms('clean')).toContain('wash');
  });

  test('prevents duplicate synonym relationships', () => {
    service.linkSynonyms('wash', 'clean');
    const result = service.linkSynonyms('wash', 'clean');

    expect(result).toBe(false);
    expect(service.getSynonyms('wash')).toEqual(['clean']);
  });

  test('creates transitive synonym relationships', () => {
    service.linkSynonyms('wash', 'clean');
    service.linkSynonyms('clean', 'tidy');

    const washSynonyms = service.getSynonyms('wash');

    expect(washSynonyms).toEqual(
      expect.arrayContaining(['clean', 'tidy'])
    );
  });

  test('deleteSynonym removes the direct relationship', () => {
    service.linkSynonyms('wash', 'clean');
    service.linkSynonyms('clean', 'tidy');

    service.deleteSynonym('wash', 'clean');

    expect(service.getSynonyms('wash')).not.toContain('clean');
    expect(service.getSynonyms('clean')).toContain('tidy');
  });

  test('deleteWord removes the word and all its relationships', () => {
    service.linkSynonyms('wash', 'clean');
    service.linkSynonyms('clean', 'tidy');

    service.deleteWord('clean');

    expect(service.getSynonyms('clean')).toEqual([]);
    expect(service.getSynonyms('wash')).not.toContain('clean');
    expect(service.getSynonyms('tidy')).not.toContain('clean');
  });

  test('normalizes input (case and whitespace)', () => {
    service.linkSynonyms(' Wash ', ' CLEAN');

    expect(service.getSynonyms('wash')).toContain('clean');
    expect(service.getSynonyms('clean')).toContain('wash');
  });

  test('does not allow a word to be its own synonym', () => {
    const result = service.linkSynonyms('wash', 'wash');

    expect(result).toBe(false);
    expect(service.getSynonyms('wash')).toEqual([]);
  });
});
