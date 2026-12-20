import type { APIRoute, InferGetStaticPropsType } from 'astro';
import { buildBearTopographySvg } from '../../../data/tokens';

export function getStaticPaths() {
  const variants = [
    { variant: 'trazo', background: 'none', stroke: '#F4F1E9' },
    { variant: 'cobalto', background: '#2455E6', stroke: '#F4F1E9' },
    { variant: 'obsidiana', background: '#0B1019', stroke: '#73DCFF' },
    { variant: 'pure-black', background: '#000000', stroke: '#F5F7FA' },
    { variant: 'sillar', background: '#F4F1E9', stroke: '#2455E6' },
  ];

  return variants.map(({ variant, background, stroke }) => ({
    params: { variant },
    props: { background, stroke },
  }));
}

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = ({ props: { background, stroke } }) =>
  new Response(buildBearTopographySvg(background, stroke), {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
