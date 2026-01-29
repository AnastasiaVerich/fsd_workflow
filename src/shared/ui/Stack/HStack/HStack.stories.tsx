import { HStack } from './HStack.tsx';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
    component: HStack,
    title: 'HStack',
    tags: ['autodocs'],
    //👇 Our exports that end in "Data" are not stories.
    excludeStories: /.*Data$/,
    args: {
    },

} satisfies Meta<typeof HStack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        children: <>
            <div style={{ border:'3px solid' }}>First El</div>
            <div style={{ border:'3px solid' }}>Second El</div>
            <div style={{ border:'3px solid' }}>Last El</div>
        </>,
    },
};