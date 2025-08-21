"use client";

import React from 'react';
import { useState } from 'react';


import {
    AppData,
    HeroPageState
} from './data/models';

const defaultAppData: AppData = {
    hero_state: HeroPageState.DAY,
    set_hero_state: () => null,

}


export const appContext = React.createContext<
    AppData
>(defaultAppData);


export const AppContextProvider = (
    {children} : {children: React.ReactNode}
    ) => {

    const [
        hero_state,
        set_hero_state
    ] = useState<
        HeroPageState
    >(defaultAppData.hero_state)

    return (
    <appContext.Provider value={{
        hero_state,
        set_hero_state
    }}>
        {children}
    </appContext.Provider>
    );

}