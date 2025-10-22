import mongoose, { Schema, Document } from 'mongoose';

export interface IServicoDocument extends Document {
  titulo: string;
  descricao: string;
  imagemUrl?: string;
  ordem: number;
}

const servicoSchema = new Schema<IServicoDocument>({
  titulo: {
    type: String,
    required: [true, 'Título é obrigatório'],
    trim: true,
  },
  descricao: {
    type: String,
    required: [true, 'Descrição é obrigatória'],
    trim: true,
  },
  imagemUrl: {
    type: String,
    trim: true,
  },
  ordem: {
    type: Number,
    required: [true, 'Ordem é obrigatória'],
    min: [0, 'Ordem não pode ser negativa'],
  },
}, {
  timestamps: true,
});

export default mongoose.model<IServicoDocument>('Servico', servicoSchema);
