# Synonyms App

Simple React Native application for managing words and their synonyms, including transitive synonym relationships.

## Features

- Add a word with one or more synonyms  
- Add additional synonyms to an existing word  
- Delete an individual word  
- Delete an individual synonym from a word  
- Transitive rule support (A ↔ B, B ↔ C ⇒ A ↔ C)  
- Basic validation and user feedback  


## Run the application
```bash
yarn install
yarn start
```

## Running tests
- Unit tests are implemented using Jest and focus on the core domain logic of the synonym service.
```bash
yarn test
```