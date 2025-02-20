import loudness from "loudness";

export default class VolumeController {
    
    #volume;
    #min;
    #max;
    #intervalId;

    constructor({ min = 0, max = 30}) {
        this.#volume = min;
        this.#min = min;
        this.#max = max;
        if (min < 0) this.#min = 0;
        if (min > 100) this.#min = 100;
        if (max < 0) this.#max = 0;
        if (max > 100) this.#max = 100;
    }
    
    wave({stepTime, step = 1 }) {
        let increasing = true;
        this.#intervalId = setInterval(() => {
            if (this.volume === this.#max) increasing = false;
            if (this.volume === this.#min) increasing = true;
            
            if (increasing) this.#increseBy(step);
            else this.#decreaseBy(step);
        }, stepTime)

    }

    #increseBy(amount) { this.volume += amount }
    #decreaseBy(amount) { this.volume -= amount }
    
    intervalWave(interval) {
        this.#intervalId = setInterval(() => {
            if (this.volume === this.#min) this.volume = this.#max;
            else this.volume = this.#min;
        }, interval)
    }
    
    stopWave() { clearInterval(this.#intervalId) }
    
    get range() { return [ this.#min, this.#max ] }
    get volume() { return this.#volume }
    set volume(value) {
        this.#volume = this.#limit(value)
        loudness.setMuted(false);
        if (this.#volume === 0) loudness.setMuted(true);
        else loudness.setVolume(this.#volume)
    }
    
    #limit(value) {
        if (value <= this.#min) return this.#min;
        if (value >= this.#max) return this.#max;
        return value;
    }
    

}