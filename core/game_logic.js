import { ask_player_action } from "./player_io.js";


// מחשב ערך יד
export function calculate_hand_value(hand) {
  let value = 0;
  const ranks = ["J", "Q", "K", "A"];
  console.log('hand: ',hand);
  
  hand.hand.forEach((element) => {
    if (ranks.includes(element.rank)) {
      value += 10;
    } else {
      value += Number(element.rank);
    }
  });
  return value;
}
//מפדיס ומחלק לשתי ידיים
export function deal_two_each(deck, player, dealer) {
  for (let i = 0; i < 2; i++) {
    let card = deck.pop()
    let card2 =deck.pop()
    player.hand.push(card);

    dealer.hand.push(card2);
  }
  const player_dealer_hand = { player: player, dealer: dealer };
  console.log("player_hand=", calculate_hand_value(player_dealer_hand.player));
  console.log("dealer_hand=", calculate_hand_value(player_dealer_hand.dealer));
}

export function dealer_play(deck, dealer) {
  dealer_count = calculate_hand_value(dealer);
  while (dealer_count < 17) {
    dealer.push(deck.pop());
    if (dealer > 21) {
      console.log("disqualification");
      return false;
    }
    else if(dealer > 17 && dealer < 21 ){
      return true 
    }
  }
}
export function player_play(deck, player) {
  let player_count = calculate_hand_value(player);
  while (player_count < 17) {
    player.hand.push(deck.pop());
    if (player > 21) {
      console.log("disqualification");
      return false;
    }
    else if(player > 17 && player < 21 ){
      return true 
    }
  }
}
export function run_full_game(deck,player,dealer){
  deal_two_each(deck,player,dealer)
  let player_choice=ask_player_action()
  while(player_choice==="H"){let pp=player_play(deck,player)
    if (pp==false){
      break
    }
    else if (pp ==true){
      continue
    }
  else if (player_choice=="S"){
    let dealer_p=dealer_play(deck,player) 
    if(dealer_p ===true){const win=calculate_hand_value(pp) > calculate_hand_value(dealer_p)
      if (win=== true){
        console.log("player win")
      }
      else if (win===false){
        console.log("dealer win")
      }

    }
      
    }
  } 
  }
  


