import input from "analiza-sync";
import { log } from "console";
export function ask_player_action() {
  let player_choice = "";
  while (player_choice !== "S" && player_choice !== "H") {
    player_choice = input("enter your choice : ");
  }
  return player_choice
}
