import { Button } from './Button.tsx';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
    component: Button,
    title: 'Button',
    tags: ['autodocs'],
    //👇 Our exports that end in "Data" are not stories.
    excludeStories: /.*Data$/,
    args: {
        onClick:()=>{},
    },

} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: 'Жмяк',
    },
};