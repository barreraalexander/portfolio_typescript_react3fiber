import { Dispatch, SetStateAction } from "react"

export enum HeroPageState {
    DAY,
    NIGHT,
}


export type AppData = {
    hero_state: HeroPageState
    set_hero_state: Dispatch<SetStateAction<HeroPageState>>
}