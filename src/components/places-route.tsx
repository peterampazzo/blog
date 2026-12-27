import { useId } from "react";
import { countries, cityPoints } from "./places-geography";

const places = [
  { step: "from", city: "Padova" },
  { step: "now", city: "Copenhagen" },
];

export function PlacesRoute() {
  const id = useId();
  return (
    <figure className="places-route mt-8">
      <svg className="h-auto w-full" viewBox="0 0 340 380" aria-hidden="true" focusable="false">
        <defs>
          <filter id={`${id}-ink`} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.045"
              numOctaves="2"
              seed="7"
              result="grain"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="grain"
              scale="1.7"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
          <filter id={`${id}-soft-edge`} x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
          <mask id={`${id}-fade`} maskUnits="userSpaceOnUse" x="0" y="0" width="340" height="380">
            <path
              data-testid="map-organic-silhouette"
              d="M147 17 C184 9 211 29 232 28 C260 26 285 53 280 82 C277 106 310 122 303 151 C297 178 319 202 298 226 C278 248 291 273 264 292 C243 307 258 333 226 344 C197 354 179 340 158 357 C135 372 107 348 108 328 C109 307 75 316 67 292 C60 272 82 251 58 234 C33 216 43 190 34 170 C23 144 47 128 48 104 C49 81 76 82 87 61 C99 38 123 24 147 17 Z"
              fill="white"
              filter={`url(#${id}-soft-edge)`}
            />
          </mask>
        </defs>
        <g
          className="places-boundaries"
          data-testid="geographic-boundaries"
          filter={`url(#${id}-ink)`}
          mask={`url(#${id}-fade)`}
        >
          {countries.map((country) => (
            <path
              key={country.name}
              d={country.d}
              className={country.home ? "places-home" : undefined}
            />
          ))}
        </g>
        <path
          className="places-route-line"
          d={`M${cityPoints.Padova.x} ${cityPoints.Padova.y} C145 214 189 192 166 169 S145 114 163 98 Q186 77 ${cityPoints.Copenhagen.x} ${cityPoints.Copenhagen.y}`}
        />
        <g className="places-label-leaders">
          <path d={`M${cityPoints.Padova.x - 3} ${cityPoints.Padova.y + 2} Q149 243 125 245`} />
        </g>
        <g className="places-dots">
          <circle data-city="Padova" cx={cityPoints.Padova.x} cy={cityPoints.Padova.y} r="1.8" />
          <circle
            data-city="Copenhagen"
            className="places-dot-current"
            cx={cityPoints.Copenhagen.x}
            cy={cityPoints.Copenhagen.y}
            r="3"
          />
        </g>
        <g className="places-city-labels">
          <text x="188" y="59">
            Copenhagen
          </text>
          <text x="119" y="253" textAnchor="end">
            Padova
          </text>
        </g>
      </svg>
      <figcaption className="mt-1 grid grid-cols-2 text-center text-xs leading-relaxed">
        {places.map((place) => (
          <span key={place.city} className="min-w-0 px-1 [overflow-wrap:break-word]">
            <span className="block text-muted-foreground">{place.step}</span>
            <span className="block font-medium text-foreground">{place.city}</span>
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
