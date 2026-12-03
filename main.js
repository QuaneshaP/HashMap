function HashMap() {
    let loadFactor = 0.75;
    let capacity = 16;
    let buckets = new Array(capacity);
    let fullCap = capacity * loadFactor;

    console.log(buckets.length)

    const hash = (key) => {

        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % capacity;
        }

        return hashCode;
    }
    const set = (key, value) => {
        let newItems = { key, value };
        let index = hash(key);

        if (index < 0 || index >= buckets.length) {
            throw new Error("Trying to access index out of bounds");
        }

        if

        buckets.splice(index, 1, newItems);

        buckets[index].value = value;

        console.log(buckets)
    }
    const get = (key) => {
        let index = hash(key);
        if (index < 0 || index >= buckets.length) {
            throw new Error("Trying to access index out of bounds");
        }

        if (buckets[index] === undefined) {
            return undefined
        }
        return buckets[index].value;

    }

    const has = (key) => {
        let index = hash(key);

        if (buckets[index] === undefined) {
            return false;
        }
        else {
            return true
        }

    }
    const remove = (key) => {
        let index = hash(key);
        if (index < 0 || index >= buckets.length) {
            throw new Error("Trying to access index out of bounds");
        }

        if (buckets[index] === undefined) {
            return false;
        }
        else {
            buckets = buckets.toSpliced(index, 1);
            buckets.push(undefined)

        }

        return true;

    }
    const length = () => {
        let size = 0;
        for (let i = 0; i < buckets.length; i++) {
            if (buckets[i] !== undefined) {
                size += 1;
            }
        }
        return size;
    }
    const clear = () => {
        buckets = new Array(capacity);
    }
    const keys = () => {
        let keyss = [];
        for (let i = 0; i < buckets.length; i++) {
            if (buckets[i] !== undefined) {
                keyss.push(buckets[i].key)
            }
        }
        return keyss;
    }
    const values = () => {
        let valuess = [];
        for (let i = 0; i < buckets.length; i++) {
            if (buckets[i] !== undefined) {
                valuess.push(buckets[i].value)
            }
        }
        return valuess;
    }
    const entries = () => {
        let entry = [];
        for (let i = 0; i < buckets.length; i++) {
            if (buckets[i] !== undefined) {
                entry.push([buckets[i].key, buckets[i].value])
            }

        }
        return entry;
    }
    const print = () => console.log(buckets);

    return { hash, set, get, has, remove, print, length, clear, keys, values, entries }
}
const test = HashMap() // or HashMap() if using a factory

test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')

