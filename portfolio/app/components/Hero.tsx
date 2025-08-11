'use client';
import "./Hero.css";
import { useState } from "react";

import Stork from './threed_scene/Stork';

enum PageState {
    DAY,
    NIGHT,
}


interface ThreedCanvasProps{
    page_state: PageState;
}

export default function Hero(){

    const [pageState, setPageState] = useState<PageState>(PageState.DAY)


    return (
        <section className='hero_section d-flex flex-column'>
            <div className='d-flex justify-content-around mb-5 text-center'>
                

                <div className="d-flex flex-column justify-content-center">
                    <p className="text-text-decoration-underline">
                        PASSIONATE
                    </p>
                    <p>
                        SOFTWARE ENGINEER
                    </p>
                </div>
                
                <div className="d-flex flex-column justify-content-center">
                    <p className="text-text-decoration-underline">
                        INVENTIVE
                    </p>
                    <p>
                        FRONTEND DEVELOPER
                    </p>
                </div>

            </div>


            <div className='d-flex justify-content-center'>
                <ThreedCanvas page_state={pageState}/>
            </div>
        </section>
    )

    
}
const ThreedCanvas: React.FC<ThreedCanvasProps> = ({page_state}) => {

    if (page_state==PageState.DAY)

    return <Stork/>

    if (page_state==PageState.NIGHT)

    return <p>moon here</p>
}

