let HST_Ontario = 1.13
let Base_cost_per_pizza = 1.75
game.splash("Welcome to Gabe's Pizza Parlor!", "Press A to order")
let Diametre_of_pizza = game.askForNumber("What is the diametre of your pizza? (inches)")
Diametre_of_pizza += Diametre_of_pizza / 2
let Subtotal = Diametre_of_pizza + Base_cost_per_pizza
game.splash("" + Subtotal + "  Subtotal (Price in CAD)")
let Final_price = Subtotal * HST_Ontario
Final_price += Final_price * 100
Final_price += Final_price / 100
Final_price = Math.round(Final_price)
game.splash("" + Final_price + "Final price (with HST)")
