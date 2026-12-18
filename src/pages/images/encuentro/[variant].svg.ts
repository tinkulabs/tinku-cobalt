import type { APIRoute, InferGetStaticPropsType } from 'astro';
import { buildEncuentroSvg } from '../../../data/tokens';

export function getStaticPaths() {
  const variants = [
    { variant: 'trazo', background: 'none', stroke: '#F4F1E9' },
    { variant: 'cobalto', background: '#2455E6', stroke: '#F4F1E9' },
    { variant: 'obsidiana', background: '#0B1019', stroke: '#73DCFF' },
    { variant: 'sillar', background: '#F4F1E9', stroke: '#2455E6' },
  ];

  return variants.map(({ variant, background, stroke }) => ({
    params: { variant },
    props: { background, stroke },
  }));
}

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = ({ props: { background, stroke } }) =>
  new Response(buildEncuentroSvg(background, stroke), {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
