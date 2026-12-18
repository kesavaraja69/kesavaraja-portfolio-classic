import type { CSSProperties } from 'react';
import type { ProjectAccent, PreviewKind } from '../../data/projects';
import { cn } from '../../lib/utils';

/**
 * AppPreview.tsx
 * ---------------------------------------------------------------------------
 * Abstract, CSS-drawn application screens.
 *
 * These are NOT screenshots and are not presented as such. They are
 * intentionally abstract representations of each app's character, used as the
 * permanent fallback layer inside <DeviceMockup>. When real screenshots are
 * dropped into /public/projects/<slug>/, <ImageWithFallback> fades them in on
 * top and these disappear.
 *
 * Everything is decorative, so the whole block is aria-hidden.
 */

interface AppPreviewProps {
  kind: PreviewKind;
  accent: ProjectAccent;
  className?: string;
}

/** Thin placeholder text line. */
function Line({
  w,
  className,
  style,
}: {
  w: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span
      className={cn('block h-[3px] rounded-full bg-white/12', className)}
      style={{ width: w, ...style }}
    />
  );
}

/** Rounded placeholder block. */
function Block({ className, style }: { className?: string; style?: CSSProperties }) {
  return <span className={cn('block rounded-md bg-white/[0.06]', className)} style={style} />;
}

const MANUSCRIPT_ROWS = [
  '88%',
  '97%',
  '71%',
  '94%',
  '84%',
  '99%',
  '62%',
  '91%',
  '76%',
  '93%',
  '82%',
  '96%',
  '68%',
  '90%',
  '79%',
  '95%',
];

/** திருவாசகம் — manuscript-inspired reading screen. */
function ManuscriptScreen({ accent }: { accent: ProjectAccent }) {
  return (
    <div
      className="flex h-full flex-col px-3.5 pt-2.5 pb-3"
      style={{
        backgroundImage: `linear-gradient(180deg, ${accent.from}1F 0%, rgba(10,9,7,0) 42%)`,
      }}
    >
      <div className="flex flex-col items-center gap-1.5">
        <span className="h-[3px] w-16 rounded-full" style={{ background: `${accent.from}80` }} />
        <span className="h-[2px] w-10 rounded-full bg-white/10" />
      </div>

      {/* Manuscript page, vertically centred in the remaining space */}
      <div className="mt-3 flex flex-1 flex-col justify-center">
        <div
          className="flex flex-col gap-2 rounded-lg p-2.5"
          style={{
            border: `1px solid ${accent.from}3D`,
            backgroundImage: `linear-gradient(180deg, ${accent.from}12, rgba(255,255,255,0.012))`,
          }}
        >
          {MANUSCRIPT_ROWS.slice(0, 8).map((width, index) => (
            <Line
              key={index}
              w={width}
              className="h-[2.5px]"
              style={{ background: `rgba(245,247,250,${index === 0 ? 0.34 : 0.18})` }}
            />
          ))}

          {/* Highlighted verse */}
          <div
            className="flex gap-1.5 rounded-md p-1.5"
            style={{ background: `${accent.from}1A`, borderLeft: `2px solid ${accent.from}` }}
          >
            <div className="flex w-full flex-col gap-1.5">
              <Line w="92%" className="h-[2.5px]" style={{ background: `${accent.from}A6` }} />
              <Line w="68%" className="h-[2.5px]" style={{ background: `${accent.from}73` }} />
            </div>
          </div>

          {MANUSCRIPT_ROWS.slice(8).map((width, index) => (
            <Line
              key={index}
              w={width}
              className="h-[2.5px]"
              style={{ background: 'rgba(245,247,250,0.16)' }}
            />
          ))}
        </div>
      </div>

      {/* Reader controls: bookmark, play (audio / TTS), share */}
      <div className="mt-2.5 flex items-center justify-between px-1">
        <Block className="size-4 rounded-[5px]" />
        <span
          className="flex size-6 items-center justify-center rounded-full"
          style={{ background: `${accent.from}2E`, border: `1px solid ${accent.from}5C` }}
        >
          <span
            className="ml-[1px] block size-0"
            style={{
              borderTop: '3px solid transparent',
              borderBottom: '3px solid transparent',
              borderLeft: `4px solid ${accent.from}`,
            }}
          />
        </span>
        <Block className="size-4 rounded-[5px]" />
      </div>
    </div>
  );
}

/** Piece layout for the abstract chess board — a plausible mid-game position. */
const CHESS_PIECES: Array<{ cell: number; white: boolean }> = [
  { cell: 3, white: false },
  { cell: 11, white: false },
  { cell: 12, white: false },
  { cell: 19, white: false },
  { cell: 27, white: true },
  { cell: 28, white: true },
  { cell: 34, white: false },
  { cell: 36, white: true },
  { cell: 43, white: true },
  { cell: 44, white: false },
  { cell: 51, white: true },
  { cell: 59, white: false },
  { cell: 60, white: true },
];

/** Chess Champion Pro — board, evaluation bar and move list. */
function ChessScreen({ accent }: { accent: ProjectAccent }) {
  return (
    <div
      className="flex h-full flex-col px-3 pt-2.5 pb-2.5"
      style={{ backgroundImage: `linear-gradient(180deg, ${accent.from}17 0%, rgba(7,9,13,0) 45%)` }}
    >
      {/* Clocks */}
      <div className="flex items-center justify-between">
        <span className="h-4 w-11 rounded-md bg-white/[0.08]" />
        <span className="size-1.5 rounded-full" style={{ background: accent.from }} />
        <span
          className="h-4 w-11 rounded-md"
          style={{ background: `${accent.from}24`, border: `1px solid ${accent.from}40` }}
        />
      </div>

      <div className="mt-2.5 flex flex-1 gap-1.5">
        {/* Evaluation bar */}
        <div className="relative w-1.5 overflow-hidden rounded-full bg-white/[0.07]">
          <span
            className="absolute inset-x-0 bottom-0 rounded-full"
            style={{ height: '58%', background: `linear-gradient(to top, ${accent.from}, #F5F7FA)` }}
          />
        </div>

        {/* Board */}
        <div className="grid flex-1 grid-cols-8 overflow-hidden rounded-[6px] border border-white/[0.07]">
          {Array.from({ length: 64 }).map((_, index) => {
            const row = Math.floor(index / 8);
            const col = index % 8;
            const light = (row + col) % 2 === 0;
            const piece = CHESS_PIECES.find((entry) => entry.cell === index);

            return (
              <span
                key={index}
                className="relative aspect-square"
                style={{ background: light ? '#33465C' : '#1B2532' }}
              >
                {piece ? (
                  <span
                    className="absolute inset-[22%] rounded-full"
                    style={{
                      background: piece.white ? '#F5F7FA' : '#0B0F14',
                      border: piece.white ? 'none' : '1px solid rgba(255,255,255,0.35)',
                      boxShadow: piece.white ? '0 1px 2px rgba(0,0,0,0.5)' : 'none',
                    }}
                  />
                ) : null}
              </span>
            );
          })}
        </div>
      </div>

      {/* Move list */}
      <div className="mt-2.5 flex flex-col gap-1.5">
        <Line w="66%" className="h-[2.5px]" />
        <Line w="48%" className="h-[2.5px]" />
        <Line w="58%" className="h-[2.5px]" />
      </div>
    </div>
  );
}

/** Bindaz Boy — community feed. */
function FeedScreen({ accent }: { accent: ProjectAccent }) {
  return (
    <div
      className="flex h-full flex-col px-3 pt-2.5 pb-2.5"
      style={{ backgroundImage: `linear-gradient(180deg, ${accent.from}14 0%, rgba(7,9,13,0) 42%)` }}
    >
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1.5">
          <Line w="52px" className="h-[3px] bg-white/28" />
          <Line w="34px" className="h-[2px]" />
        </div>
        <span className="relative flex size-5 items-center justify-center rounded-full bg-white/[0.07]">
          <span
            className="absolute -top-0.5 -right-0.5 size-1.5 rounded-full"
            style={{ background: accent.from }}
          />
        </span>
      </div>

      {/* Search */}
      <div className="mt-2.5 flex h-6 items-center gap-1.5 rounded-full bg-white/[0.05] px-2.5">
        <span className="size-2 rounded-full border border-white/30" />
        <Line w="46px" className="h-[2px]" />
      </div>

      {/* Cards */}
      <div className="mt-2.5 flex flex-1 flex-col gap-2">
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            className="flex flex-col gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.025] p-2"
          >
            <div className="flex items-center gap-1.5">
              <span
                className="size-3.5 rounded-full"
                style={{
                  background: `linear-gradient(140deg, ${accent.from}, ${accent.to})`,
                  opacity: 1 - index * 0.2,
                }}
              />
              <Line w="40px" className="h-[2px]" />
              <span className="ml-auto h-2 w-6 rounded-full" style={{ background: `${accent.from}30` }} />
            </div>
            <Line w={index === 1 ? '84%' : '92%'} className="h-[2.5px]" />
            <Line w={index === 2 ? '58%' : '70%'} className="h-[2.5px]" />
          </div>
        ))}
      </div>

      {/* Bottom navigation */}
      <div className="mt-2.5 flex items-center justify-around rounded-full bg-white/[0.045] py-1.5">
        {[0, 1, 2, 3].map((index) => (
          <span
            key={index}
            className="size-2 rounded-[3px]"
            style={{ background: index === 0 ? accent.from : 'rgba(255,255,255,0.16)' }}
          />
        ))}
      </div>
    </div>
  );
}

/** Flutter Web Gallery — API-driven image grid. */
function GalleryScreen({ accent }: { accent: ProjectAccent }) {
  const tiles = [
    'h-14',
    'h-10',
    'h-12',
    'h-9',
    'h-12',
    'h-16',
    'h-11',
    'h-14',
    'h-10',
    'h-13',
    'h-9',
    'h-12',
  ];

  return (
    <div
      className="flex h-full flex-col px-3 pt-2.5 pb-2.5"
      style={{ backgroundImage: `linear-gradient(180deg, ${accent.from}14 0%, rgba(7,9,13,0) 40%)` }}
    >
      {/* Search bar */}
      <div
        className="flex h-6 items-center gap-1.5 rounded-lg px-2.5"
        style={{ background: 'rgba(255,255,255,0.05)', border: `1px solid ${accent.from}30` }}
      >
        <span className="size-2 rounded-full border border-white/35" />
        <Line w="52px" className="h-[2px]" />
        <span className="ml-auto h-2.5 w-5 rounded-full" style={{ background: `${accent.from}40` }} />
      </div>

      {/* Masonry-ish grid */}
      <div className="mt-2.5 grid flex-1 grid-cols-3 gap-1.5 content-start overflow-hidden">
        {tiles.map((height, index) => (
          <span
            key={index}
            className={cn('rounded-[5px]', height)}
            style={{
              background: `linear-gradient(150deg, ${accent.from}${index % 3 === 0 ? '38' : '1F'}, rgba(255,255,255,0.03))`,
              border: '1px solid rgba(255,255,255,0.06)',
            }}
          />
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-2 flex items-center justify-center gap-1">
        {[0, 1, 2].map((index) => (
          <span
            key={index}
            className="rounded-full"
            style={{
              width: index === 0 ? '12px' : '4px',
              height: '4px',
              background: index === 0 ? accent.from : 'rgba(255,255,255,0.18)',
            }}
          />
        ))}
      </div>
    </div>
  );
}

/** HouseCare — home overview dashboard. */
function HomeCareScreen({ accent }: { accent: ProjectAccent }) {
  return (
    <div
      className="flex h-full flex-col px-3 pt-2.5 pb-2.5"
      style={{ backgroundImage: `linear-gradient(180deg, ${accent.from}14 0%, rgba(7,9,13,0) 38%)` }}
    >
      {/* Header */}
      <div className="flex items-center gap-1.5">
        <Block className="size-4 rounded-[5px]" />
        <div className="flex flex-col gap-1">
          <Line w="46px" className="h-[3px] bg-white/30" />
          <Line w="62px" className="h-[2px]" />
        </div>
        <span
          className="ml-auto size-3.5 rounded-full"
          style={{ background: `${accent.from}26`, border: `1px solid ${accent.from}40` }}
        />
        <span className="size-3.5 rounded-full bg-white/[0.06]" />
      </div>

      {/* Greeting card */}
      <div className="mt-2.5 flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.025] p-2.5">
        <div className="flex flex-col gap-1.5">
          <Line w="64px" className="h-[3px] bg-white/25" />
          <Line w="46px" className="h-[2px]" />
        </div>
        <span
          className="size-5 rounded-full"
          style={{ background: `linear-gradient(140deg, ${accent.from}, ${accent.to})`, opacity: 0.85 }}
        />
      </div>

      {/* Overview tiles */}
      <div className="mt-2.5 grid grid-cols-2 gap-1.5">
        {[0, 1, 2, 3].map((index) => (
          <div
            key={index}
            className="flex flex-col gap-1.5 rounded-lg border p-2"
            style={{
              borderColor: `${accent.from}22`,
              background: `linear-gradient(150deg, ${accent.from}1A, rgba(255,255,255,0.015))`,
            }}
          >
            <div className="flex items-center justify-between">
              <span
                className="h-3 w-4 rounded-sm"
                style={{ background: `${accent.from}${index === 1 ? 'A0' : 'C0'}` }}
              />
              <span className="size-3.5 rounded-full" style={{ background: `${accent.from}30` }} />
            </div>
            <Line w="70%" className="h-[2px]" />
            <Line w="50%" className="h-[2px]" />
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="mt-2.5 grid grid-cols-3 gap-1.5">
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-1.5 rounded-lg border border-white/[0.05] bg-white/[0.02] py-2"
          >
            <span className="size-3 rounded-full" style={{ background: `${accent.from}40` }} />
            <Line w="26px" className="h-[2px]" />
          </div>
        ))}
      </div>

      {/* Bottom navigation */}
      <div className="mt-auto flex items-center justify-around rounded-full bg-white/[0.045] py-2">
        {[0, 1, 2, 3, 4].map((index) => (
          <span
            key={index}
            className="rounded-full"
            style={{
              width: index === 2 ? '16px' : '6px',
              height: '6px',
              background: index === 0 || index === 2 ? accent.from : 'rgba(255,255,255,0.16)',
            }}
          />
        ))}
      </div>
    </div>
  );
}

/** Scrolless — digital wellbeing balance screen. */
function WellbeingScreen({ accent }: { accent: ProjectAccent }) {
  return (
    <div
      className="flex h-full flex-col px-3 pt-2.5 pb-2.5"
      style={{ backgroundImage: `linear-gradient(180deg, ${accent.from}12 0%, rgba(7,9,13,0) 40%)` }}
    >
      {/* Header */}
      <div className="flex items-center gap-1.5">
        <span
          className="size-4 rounded-full"
          style={{ background: `linear-gradient(140deg, ${accent.from}, ${accent.to})` }}
        />
        <Line w="54px" className="h-[3px] bg-white/30" />
        <span className="ml-auto size-4 rounded-full border border-white/10 bg-white/[0.04]" />
        <span className="size-4 rounded-full border border-white/10 bg-white/[0.04]" />
      </div>

      {/* Headline */}
      <div className="mt-3 flex flex-col gap-1.5">
        <Line w="88%" className="h-[9px] rounded-[3px] bg-white/70" />
        <Line w="70%" className="h-[9px] rounded-[3px] bg-white/70" />
        <Line w="58%" className="mt-1 h-[2.5px]" />
      </div>

      {/* Today, by app */}
      <div className="mt-2.5 flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.025] p-2">
        <span
          className="flex size-6 items-center justify-center rounded-md"
          style={{ background: `${accent.from}1F` }}
        >
          <span
            className="ml-[1px] block size-0"
            style={{
              borderTop: '3px solid transparent',
              borderBottom: '3px solid transparent',
              borderLeft: `4px solid ${accent.from}`,
            }}
          />
        </span>
        <div className="flex flex-col gap-1.5">
          <Line w="44px" className="h-[2.5px] bg-white/30" />
          <Line w="60px" className="h-[2px]" />
        </div>
        <span className="ml-auto h-2 w-5 rounded-full" style={{ background: `${accent.from}30` }} />
      </div>

      {/* Balance card */}
      <div
        className="mt-2.5 flex flex-1 flex-col rounded-xl border p-3"
        style={{
          borderColor: `${accent.from}26`,
          background: `linear-gradient(160deg, ${accent.from}16, rgba(255,255,255,0.02))`,
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1.5">
            <Line w="52px" className="h-[3px] bg-white/30" />
            <Line w="40px" className="h-[3px] bg-white/30" />
          </div>
          <span
            className="rounded-full px-2 py-1"
            style={{ background: `${accent.from}18`, border: `1px solid ${accent.from}30` }}
          >
            <Line w="34px" className="h-[2px]" />
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex flex-col gap-1.5">
            <Line w="48px" className="h-[2px]" />
            <span className="block h-9 w-14 rounded-md" style={{ background: `${accent.from}C0` }} />
            <Line w="56px" className="h-[2px]" />
          </div>
          <span
            className="flex size-16 items-center justify-center rounded-full"
            style={{ border: `3px solid ${accent.from}30` }}
          >
            <span
              className="size-8 rounded-full"
              style={{
                background: `linear-gradient(140deg, ${accent.from}, ${accent.to})`,
                opacity: 0.85,
              }}
            />
          </span>
        </div>

        <div className="mt-3 h-[3px] w-full rounded-full bg-white/10">
          <span className="block h-full w-[18%] rounded-full" style={{ background: accent.from }} />
        </div>

        <div className="mt-3 flex items-center justify-between px-2">
          <div className="flex flex-col items-center gap-1.5">
            <span className="h-3 w-8 rounded-sm" style={{ background: `${accent.from}C0` }} />
            <Line w="30px" className="h-[2px]" />
          </div>
          <span className="h-6 w-px bg-white/10" />
          <div className="flex flex-col items-center gap-1.5">
            <span className="h-3 w-8 rounded-sm bg-white/25" />
            <Line w="30px" className="h-[2px]" />
          </div>
        </div>
      </div>

      {/* Bottom navigation */}
      <div className="mt-2.5 flex items-center justify-around rounded-full bg-white/[0.045] py-2">
        {[0, 1, 2].map((index) => (
          <span
            key={index}
            className="rounded-[3px]"
            style={{
              width: index === 0 ? '18px' : '8px',
              height: '5px',
              background: index === 0 ? accent.from : 'rgba(255,255,255,0.16)',
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function AppPreview({ kind, accent, className }: AppPreviewProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('absolute inset-0 h-full w-full overflow-hidden bg-[#07090D]', className)}
    >
      {/* Screen wash */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(ellipse 90% 55% at 50% 0%, ${accent.glow}, transparent 70%)`,
        }}
      />

      <div className="relative h-full w-full">
        {kind === 'manuscript' ? <ManuscriptScreen accent={accent} /> : null}
        {kind === 'chess' ? <ChessScreen accent={accent} /> : null}
        {kind === 'feed' ? <FeedScreen accent={accent} /> : null}
        {kind === 'gallery' ? <GalleryScreen accent={accent} /> : null}
        {kind === 'homecare' ? <HomeCareScreen accent={accent} /> : null}
        {kind === 'wellbeing' ? <WellbeingScreen accent={accent} /> : null}
      </div>
    </div>
  );
}
