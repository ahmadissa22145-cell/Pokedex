
import {test, expect} from "vitest";
import { Cache } from "./cache";


test.concurrent.each([

    {
        key: "https://pokeapi.co/api/v2/location-area",
        val: {
            count: 1093,
            next: "https://pokeapi.co/api/v2/location-area?offset=20&limit=20",
            previous: null,
            results: [
                        {
                            name: "canalave-city-area",
                            url: "https://pokeapi.co/api/v2/location-area/1/",
                        },
                        {
                            name: "eterna-city-area",
                            url: "https://pokeapi.co/api/v2/location-area/2/",
                        },
                    ]
  
            },
           
        interval: 2000,    
    },
    {
        key: "https://pokeapi.co/api/v2/location-area?offset=20&limit=20",
        val: {
            count: 1093,
            next: "https://pokeapi.co/api/v2/location-area?offset=40&limit=20",
            previous: "https://pokeapi.co/api/v2/location-area?offset=0&limit=20",
            results: [
                        {
                            name: "mt-coronet-1f-route-216",
                            url: "https://pokeapi.co/api/v2/location-area/21/",
                        },

                        {
                            name: "mt-coronet-1f-route-211",
                            url: "https://pokeapi.co/api/v2/location-area/22/",
                        },
                    ],
            },
            
        interval: 1000,    
    },

])("Test Caching $interval ms", async ({key, val, interval}) =>{

    const cache = new Cache(interval);

    cache.add(key, val);
    const cached = cache.get(key);

    expect(cached?.val).toEqual(val);

    await new Promise((resolve) => setTimeout(resolve, interval + 100));
    const repead = cache.get(key);
    expect(repead).toEqual(undefined);

    cache.stopReapLoop();
})