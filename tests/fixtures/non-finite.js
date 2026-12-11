import { defaults, list, maxUploadSize, offset, parseRatio } from './macros/numbers.ts' with { type: 'macro' }

console.log(maxUploadSize, parseRatio(), Object.is(offset, -0))
console.log(list)
console.log(defaults)
