'use client';
import "./Hero.css";
import { useState, useContext } from "react";
import { appContext } from "../appData";

import { lazy, Suspense } from 'react'

const Stork = lazy(() => import("./threed_scene/Stork/Stork"));


// import Stork from './threed_scene/Stork/Stork';

// const Stork = dynamic(() =>
//    import('./threed_scene/Stork/Stork').then((mod) => mod.Stork),
//    {
//        ssr: false
//    }
// )

import { HeroPageState } from "../data/models";

// enum PageState {
//     DAY,
//     NIGHT,
// } 


interface ThreedCanvasProps{
    page_state: HeroPageState;
}

export default function Hero(){

    // const [pageState, setPageState] = useState<HeroPageState>(HeroPageState.DAY)

    const {
        hero_state,
        set_hero_state
    } = useContext(appContext)

    return (
        <section
            className='hero_section d-flex flex-column'
        >
            <div
                className='d-flex justify-content-around mb-5 text-center'
            >
                <div
                    className="d-flex justify-content-center"
                >
                    <h3
                        
                    >
                        <b className="typo-1">PASSIONATE</b>
                        <br></br>
                        <span className="typo-2">
                        SOFTWARE ENGINEER
                        </span>
                    </h3>
                </div>
                
                <div
                    className="d-flex flex-column justify-content-center"
                >
                    <h3
                        
                    >
                        <b className="typo-1">INVENTIVE</b>
                        <br></br>
                        <span className="typo-2">
                        FRONTEND DEVELOPER
                        </span>
                    </h3>
                </div>

            </div>


            <div className='d-flex justify-content-center'>
                <ThreedCanvas page_state={hero_state}/>
            </div>
        </section>
    )

    
}


const ThreedCanvas: React.FC<
    ThreedCanvasProps
> = (
    {page_state}
) => {

    if (page_state==HeroPageState.DAY)

    return <Stork/>

    if (page_state==HeroPageState.NIGHT)

    return <p>moon here</p>
}

