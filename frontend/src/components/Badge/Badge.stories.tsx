import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from './Badge';

// Configuração principal do componente no Storybook
const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'], // Gera a documentação automática
};

export default meta;
type Story = StoryObj<typeof Badge>;

// Cenário 1: Produto disponível
export const EmEstoque: Story = {
  args: {
    text: 'Em Estoque',
    variant: 'success',
  },
};

// Cenário 2: Produto acabou
export const Esgotado: Story = {
  args: {
    text: 'Esgotado',
    variant: 'danger',
  },
};