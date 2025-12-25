// NOTE: For this task, UI strings are centralized in a simple constants file.
// A full i18n solution was intentionally not introduced to avoid unnecessary
// complexity, as localization is not a core requirement of the assignment.

export const STRINGS = {
  common: {
    delete: 'Delete',
    cancel: 'Cancel',
    save: 'Save',
    added: "Synonyms added successfully.",
  },

  search: {
    label: 'Search word',
    minCharsError: 'Enter at least 3 characters',
    noResults: (query: string) =>
      `No synonyms found for "${query}"`,
  },
  details: {
    noSynonyms: 'No synonyms available for this word.',
    deleteWordConfirm: (word: string) =>
      `Are you sure you want to delete the word "${word}"?`,
    deleteSynonymConfirm: (synonym: string) =>
      `Are you sure you want to remove "${synonym}" as a synonym?`,
  },
  manage: {
    wordLabel: 'Word',
    synonymLabel: 'Synonyms',
    validation: {
      wordRequired: 'Word is required',
      synonymRequired: 'All fields must be filled',
      atLeastOneSynonym: 'Please add at least one synonym',
    },
  },
  dialogs: {
    synonymAlreadyExistsTitle: 'Already exists',
    synonymAlreadyExistsMessage: (synonym: string, word: string) =>
      `The synonym "${synonym}" is already linked to "${word}".`,
    ok: 'OK',
  },
};
