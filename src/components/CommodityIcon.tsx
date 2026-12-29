import { Leaf } from 'lucide-react'

// Decorative, offline illustrations. The adjacent heading supplies the localized name.
const vegetables = new Map([
  ['onion', <g>
    <path fill="#b78046" d="M28 17 23 4l6 4 3-7 3 7 6-3-7 14Z" />
    <path fill="#923058" d="M28 10c4 6 26 9 28 25 2 15-10 24-25 24C14 59 6 49 8 35c2-13 20-16 20-25Z" />
    <path fill="#cf5482" d="M29 12c-1 8-17 12-17 26 0 9 7 17 18 18-12-13-9-29-1-44Z" />
    <path fill="#f098b7" d="M30 15c-4 14-6 25 1 38-1-15 7-23-1-38ZM15 34q0-7 9-11l-6 12Z" />
    <path fill="#b74276" d="M34 17c20 16 15 31 2 39 7-14 6-24-2-39Z" />
  </g>],
  ['potato', <g transform="rotate(-28 32 32)">
    <path fill="#bc7837" d="M4 32C5 17 17 11 30 14c10 2 24-4 29 11 6 21-9 29-28 28C14 53 2 45 4 32Z" />
    <path fill="#e6a954" d="M5 31C7 17 17 11 30 14c10 2 22-3 27 10 0 12-7 22-27 22S4 41 5 31Z" />
    <path fill="#ffcf7d" d="M10 27q5-12 21-8l15 1c4 2-2 8-13 7-15-3-24 8-23 0Z" />
    <path stroke="#9f6026" strokeWidth="3" strokeLinecap="round" d="m16 35 1 1m9-14h1m7 17 1-1m13-11h1m-3 16h1" />
  </g>],
  ['tomato', <g>
    <path fill="#c4321f" d="M32 15C8 6-2 37 13 51c10 10 31 10 40-2 14-18-1-43-21-34Z" />
    <path fill="#f24c31" d="M32 15C10 7 1 32 11 45c8 12 40 5 42-13 2-13-9-21-21-17Z" />
    <path fill="#ff9b73" d="M12 33q0-10 12-12c4 4-8 15-12 12Z" />
    <path fill="#47823a" d="m30 14-4-9 4-2 4 10 12-6-7 9 12 4-16 1-7 8v-9l-14-3 10-3-5-6Z" />
  </g>],
  ['cabbage', <g>
    <circle fill="#86b54b" cx="32" cy="32" r="25" />
    <path fill="#c7dc76" d="M11 29Q10 12 26 10l6 4Q46 5 53 24 36 14 24 38Z" />
    <path fill="#4c9044" d="M10 19Q0 30 10 46q8 14 27 11 21 1 23-24l-5-11Q45 40 33 44 17 41 10 19Z" />
    <path fill="none" stroke="#b9db78" strokeWidth="2.5" d="M32 56Q26 44 13 35m20 18q1-13 21-23m-30 5q7-12-7-19m15 14q11-12 12-13" />
  </g>],
  ['cauliflower', <g>
    <path fill="#417e45" d="M4 21Q3 54 31 59q32-7 29-41L34 30Z" />
    <g fill="#fff2ca" stroke="#ddc99b" strokeWidth="2">
      <circle cx="23" cy="19" r="11" /><circle cx="38" cy="18" r="12" />
      <circle cx="47" cy="28" r="11" /><circle cx="16" cy="31" r="11" />
      <circle cx="31" cy="30" r="14" />
    </g>
    <path fill="#82ac4d" d="M32 57Q11 57 6 32q23 3 28 18 8-14 24-18-4 22-26 25Z" />
  </g>],
  ['brinjal', <g>
    <path fill="#542e79" d="M41 10C32 13 29 26 16 29-3 34 4 63 27 57c17-5 30-27 24-41Z" />
    <path fill="#8e55af" d="M40 15Q29 30 17 32C6 34 6 49 17 50c13 1 25-25 23-35Z" />
    <path fill="#d7a4df" d="M14 43q-2-7 11-10-4 11-11 10Z" />
    <path fill="#56873b" d="m43 11 8-10 4 3-7 9q7 3 7 14l-10-6-5 6-2-9-11-2q6-7 16-5Z" />
  </g>],
  ['bhindi', <g strokeLinecap="round">
    <path fill="#6ba535" d="M9 59Q19 23 30 10l10 4q-5 18-31 45Z" />
    <path fill="#37743b" d="m28 13 3-7 5 1 2-5 5 2-1 6 2 4-5 5Z" />
    <path fill="#468c3c" d="M17 58q13-23 29-36l9 9Q41 48 17 58Z" />
    <path fill="#2b6531" d="m42 24 8-7 4 2 4-4 4 4-4 4 1 6-6 4Z" />
    <path stroke="#b9d767" strokeWidth="2" d="m16 46 16-26m-5 30 18-20" />
  </g>],
])

export function CommodityIcon({ id }: { id: string }) {
  const graphic = vegetables.get(id)
  return graphic ? (
    <svg aria-hidden viewBox="0 0 64 64" className="size-11 shrink-0">{graphic}</svg>
  ) : <Leaf aria-hidden className="size-9 text-emerald-700" />
}
