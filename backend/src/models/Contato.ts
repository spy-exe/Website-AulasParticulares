import mongoose, { Schema, Document } from 'mongoose';

export interface IContatoDocument extends Document {
  nome: string;
  email: string;
  telefone?: string;
  mensagem: string;
  dataEnvio: Date;
  respondido: boolean;
}

const contatoSchema = new Schema<IContatoDocument>({
  nome: {
    type: String,
    required: [true, 'Nome é obrigatório'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email é obrigatório'],
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Por favor, forneça um email válido'],
  },
  telefone: {
    type: String,
    trim: true,
  },
  mensagem: {
    type: String,
    required: [true, 'Mensagem é obrigatória'],
    trim: true,
  },
  dataEnvio: {
    type: Date,
    default: Date.now,
  },
  respondido: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

export default mongoose.model<IContatoDocument>('Contato', contatoSchema);
