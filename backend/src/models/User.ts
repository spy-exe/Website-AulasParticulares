import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUserDocument extends Document {
  nome: string;
  email: string;
  senha: string;
  telefone?: string;
  dataCadastro: Date;
  planoAtivo?: mongoose.Types.ObjectId;
  role: 'aluno' | 'admin';
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const userSchema = new Schema<IUserDocument>({
  nome: {
    type: String,
    required: [true, 'Nome é obrigatório'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email é obrigatório'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Por favor, forneça um email válido'],
  },
  senha: {
    type: String,
    required: [true, 'Senha é obrigatória'],
    minlength: [6, 'A senha deve ter no mínimo 6 caracteres'],
    select: false,
  },
  telefone: {
    type: String,
    trim: true,
  },
  dataCadastro: {
    type: Date,
    default: Date.now,
  },
  planoAtivo: {
    type: Schema.Types.ObjectId,
    ref: 'Plano',
  },
  role: {
    type: String,
    enum: ['aluno', 'admin'],
    default: 'aluno',
  },
}, {
  timestamps: true,
});

// Hash da senha antes de salvar
userSchema.pre('save', async function (next) {
  if (!this.isModified('senha')) {
    return next();
  }

  try {
    const salt = await bcrypt.genSalt(10);
    this.senha = await bcrypt.hash(this.senha, salt);
    next();
  } catch (error: any) {
    next(error);
  }
});

// Método para comparar senha
userSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.senha);
};

export default mongoose.model<IUserDocument>('User', userSchema);
