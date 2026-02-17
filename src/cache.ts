import type { CacheEntry } from "./pokecache.js";

export class Cache{

    #cache = new Map<string, CacheEntry<unknown>>();
    #reapIntervalId : NodeJS.Timeout | undefined = undefined;
    #interval: number;

    constructor(interval: number){
        this.#interval = interval;
        this.#startReapLoop();
    }

    add<T> (key: string, val: T) {

        const entry: CacheEntry<T> = {
            createdAt: Date.now(),
            val: val
        }

        this.#cache.set(key, entry);
    }

    get<T>(key: string){

        const cutoffTime = Date.now() - this.#interval;
        const cached = this.#cache.get(key) as CacheEntry<T> | undefined;

        if(!cached)
            return undefined;

        if(cached.createdAt < cutoffTime){
            this.#cache.delete(key);
            return undefined;
        }

        return cached;
    }

    #reap(){

        const cutoffTime  = Date.now() - this.#interval;
        for(const [key, entry] of this.#cache.entries()){

            if(entry.createdAt < cutoffTime){
                this.#cache.delete(key);
            }
        }
    }

    #startReapLoop(){

        if(this.#reapIntervalId) return;

        this.#reapIntervalId = setInterval(() =>{
            this.#reap();
        }, this.#interval);
    }

    stopReapLoop(){

        if(!this.#reapIntervalId) return;

        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }
}