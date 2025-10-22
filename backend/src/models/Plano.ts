import mongoose, { Schema, Document } from 'mongoose';

export interface IPlanoDocument extends Document {
  nome: string;
  preco: number;
  periodo: 'mensal' | 'semestral' | 'anual';
  acessoDuracao: string;
  aulasPorSemana: number;
  horasPorDia: number;
  correcoesPorSemana: number;
  destaque: boolean;
  descricao?: string;
}

const planoSchema = new Schema<IPlanoDocument>({
  nome: {
    type: String,
    required: [true, 'Nome do plano é obrigatório'],
    trim: true,
  },
  preco: {
    type: Number,
    required: [true, 'Preço é obrigatório'],
    min: [0, 'Preço não pode ser negativo'],
  },
  periodo: {
    type: String,
    required: [true, 'Período é obrigatório'],
    enum: ['mensal', 'semestral', 'anual'],
  },
  acessoDuracao: {
    type: String,
    required: [true, 'Duração do acesso é obrigatória'],
  },
  aulasPorSemana: {
    type: Number,
    required: [true, 'Número de aulas por semana é obrigatório'],
    min: [0, 'Número de aulas não pode ser negativo'],
  },
  horasPorDia: {
    type: Number,
    required: [true, 'Horas por dia são obrigatórias'],
    min: [0, 'Horas por dia não podem ser negativas'],
  },
  correcoesPorSemana: {
    type: Number,
    required: [true, 'Número de correções por semana é obrigatório'],
    min: [0, 'Número de correções não pode ser negativo'],
  },
  destaque: {
    type: Boolean,
    default: false,
  },
  descricao: {
    type: String,
    trim: true,
  },
}, {
  timestamps: true,
});

export default mongoose.model<IPlanoDocument>('Plano', planoSchema);
