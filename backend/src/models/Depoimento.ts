import mongoose, { Schema, Document } from 'mongoose';

export interface IDepoimentoDocument extends Document {
  nomeAluno: string;
  fotoUrl?: string;
  depoimento: string;
  nota?: string;
  aprovacao?: string;
  dataPublicacao: Date;
  aprovado: boolean;
}

const depoimentoSchema = new Schema<IDepoimentoDocument>({
  nomeAluno: {
    type: String,
    required: [true, 'Nome do aluno é obrigatório'],
    trim: true,
  },
  fotoUrl: {
    type: String,
    trim: true,
  },
  depoimento: {
    type: String,
    required: [true, 'Depoimento é obrigatório'],
    trim: true,
  },
  nota: {
    type: String,
    trim: true,
  },
  aprovacao: {
    type: String,
    trim: true,
  },
  dataPublicacao: {
    type: Date,
    default: Date.now,
  },
  aprovado: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

export default mongoose.model<IDepoimentoDocument>('Depoimento', depoimentoSchema);
