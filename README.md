# What Dog Are You?

A branching story quiz: go on an adventure with your pup pals through Barksville and Kibble Kingdom, and find out which of 8 dogs you are.

| Dog | Type |
|---|---|
| German Shepherd | The Leader |
| Husky | The Adventurer |
| Border Collie | The Planner |
| Golden Retriever | The Caregiver |
| Labrador | The Social Butterfly |
| Corgi | The Performer |
| Beagle | The Investigator |
| Shiba Inu | The Independent One |

## Play it
Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server
```

then go to http://localhost:8000.

## Editing
- **Story and scoring:** `js/mainGame.js`. Each scene's choices are `"Answer text": [nextScene, ["Breed", ...]]`, and every breed listed gets a point. Scene `0` ends the quiz.
- **Art:** the images in `dog_images/` are placeholders. To add real art, replace a file and keep its name. Result cards are `dog_images/id_cards/<Breed>.png`.

## Credits
Based on [vegetal](https://github.com/sophie006liu/vegetal) ("What Vegetable Are You?") by sophie006liu, licensed under Apache 2.0 (see `LICENSE`). This version replaces the story, results and images with dog-themed ones. Font: Pixelify Sans (see `Pixelify_Sans/`).
