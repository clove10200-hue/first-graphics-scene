Welcome to Archr, the premier archery simulation webapp! Sure, we don't have the budget for a bow, but we have the next best thing: an endless supply of arrows
and the ThreeJS library!

This app is intended to be a simple physics simulator with an archery range as the framing device. The user can spawn in an arrow with the Nock Arrow button, despawn it with the Retrieve Arrow button, adjust the current position of the arrow with the directional buttons, and release the arrow with the Fire! button.

A flag flaps stiffly in the breeze as the simulation's standalone animation, indicating the direction of the wind for the user.

The app simulates both wind and gravity as forces on the arrow, and implements collision detection for both the ground and the target itself. The arrow will come to a halt if it hits the target and will automatically despawn if it hits the ground. 