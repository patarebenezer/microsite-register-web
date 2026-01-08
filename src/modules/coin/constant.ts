import { Content1, Content2, Content3, Content4 } from './content';

const menus = [
  { label: 'About Coins', content: Content1 },
  { label: 'How to use Fooma Coins', content: Content2 },
  { label: 'Coins validity period', content: Content3 },
  { label: 'How to see fooma coins transaction history', content: Content4 },
];

export type TMenuLists = {
  label: string;
  slug: string;
  content: (() => JSX.Element) | undefined;
};

export const menuLists: TMenuLists[] = menus?.map((_menu) => ({
  label: _menu?.label,
  slug: _menu?.label?.toLowerCase()?.replaceAll(' ', '-'),
  content: _menu?.content,
}));
