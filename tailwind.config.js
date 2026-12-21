/** @type {import('tailwindcss').Config} */
export default {
  future: { hoverOnlyWhenSupported: true },
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        marker: ['"Permanent Marker"', 'cursive'],
        hand: ['"Patrick Hand"', 'Comic Sans MS', 'cursive'],
      },
      colors: {
        ink: '#1d1a2b',
        paper: '#fdf8e8',
        rule: '#a9c8ee',
        margin: '#f28b8b',
        redpen: '#d7263d',
        hilite: { yellow: '#fff35c', pink: '#ff8ad8', green: '#8dff8a', blue: '#7fe3ff' },
      },
      keyframes: {
        shake: {
          '0%,100%': { transform: 'translate(0,0)' },
          '20%': { transform: 'translate(-4px,2px)' },
          '40%': { transform: 'translate(4px,-2px)' },
          '60%': { transform: 'translate(-3px,-3px)' },
          '80%': { transform: 'translate(3px,3px)' },
        },
        bigshake: {
          '0%,100%': { transform: 'translate(0,0) rotate(0)' },
          '10%': { transform: 'translate(-12px,6px) rotate(-1deg)' },
          '30%': { transform: 'translate(12px,-8px) rotate(1deg)' },
          '50%': { transform: 'translate(-10px,-6px) rotate(-0.5deg)' },
          '70%': { transform: 'translate(8px,8px) rotate(0.5deg)' },
          '90%': { transform: 'translate(-4px,2px)' },
        },
        pop: { '0%': { transform: 'scale(.6)', opacity: '0' }, '70%': { transform: 'scale(1.08)', opacity: '1' }, '100%': { transform: 'scale(1)' } },
        bob: { '0%,100%': { transform: 'translateY(0) rotate(-2deg)' }, '50%': { transform: 'translateY(-8px) rotate(2deg)' } },
        rumble: { '0%,100%': { transform: 'translate(0,0) rotate(0)' }, '25%': { transform: 'translate(-2px,1px) rotate(-1deg)' }, '75%': { transform: 'translate(2px,-1px) rotate(1deg)' } },
        rise: { '0%': { transform: 'translateY(0)', opacity: '1' }, '100%': { transform: 'translateY(-70px)', opacity: '0' } },
        stamp: { '0%': { transform: 'scale(3) rotate(-25deg)', opacity: '0' }, '60%': { transform: 'scale(.9) rotate(-12deg)', opacity: '1' }, '100%': { transform: 'scale(1) rotate(-12deg)', opacity: '1' } },
      },
      animation: {
        shake: 'shake .35s linear 2',
        bigshake: 'bigshake .7s cubic-bezier(.36,.07,.19,.97) 1',
        pop: 'pop .45s cubic-bezier(.2,1.4,.4,1) both',
        bob: 'bob 2.4s ease-in-out infinite',
        rumble: 'rumble .15s linear infinite',
        rise: 'rise .9s ease-out forwards',
        stamp: 'stamp .55s cubic-bezier(.2,1.4,.4,1) forwards',
      },
    },
  },
  plugins: [],
};
