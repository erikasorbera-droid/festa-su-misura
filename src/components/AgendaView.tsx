import React, { useState } from 'react';
import { Plus, Minus, Trash2, Check } from 'lucide-react';
import { GuestCounters, TodoItem } from '../types';
import { BoundNotebookRibbonIcon } from './BoutiqueIcons';

interface AgendaViewProps {
  todos: TodoItem[];
  guests: GuestCounters;
  onToggleTodo: (id: string) => void;
  onAddTodo: (text: string) => void;
  onDeleteTodo: (id: string) => void;
  onUpdateCounter: (kind: 'adults' | 'children', delta: number) => void;
  onAddGuestEntry: (name: string, type: 'adult' | 'child') => void;
  onRemoveGuestEntry: (id: string) => void;
}

export const AgendaView: React.FC<AgendaViewProps> = ({
  todos,
  guests,
  onToggleTodo,
  onAddTodo,
  onDeleteTodo,
  onUpdateCounter,
  onAddGuestEntry,
  onRemoveGuestEntry,
}) => {
  const [section, setSection] = useState<'todo' | 'guests'>('todo');
  const [newTask, setNewTask] = useState('');
  const [guestName, setGuestName] = useState('');
  const [guestType, setGuestType] = useState<'adult' | 'child'>('adult');

  const completedCount = todos.filter((t) => t.done).length;
  const totalGuests = guests.adults + guests.children;

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    onAddTodo(newTask.trim());
    setNewTask('');
  };

  const handleAddGuest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    onAddGuestEntry(guestName.trim(), guestType);
    setGuestName('');
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <header className="text-center space-y-2">
        <div className="w-12 h-12 mx-auto rounded-full bg-[#EAF0EB] text-[#4F6D56] flex items-center justify-center">
          <BoundNotebookRibbonIcon className="w-6 h-6" />
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2F2A25]">
          Agenda della Festa
        </h1>
        <p className="text-sm sm:text-base text-[#6C635B]">
          Il tuo taccuino ordinato per non dimenticare nessun dettaglio.
        </p>
      </header>

      {/* Switch tra Cose da fare e Lista Invitati */}
      <div className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-[#F6F1E7] border border-[#2F2A25]/8 max-w-md mx-auto">
        <button
          type="button"
          onClick={() => setSection('todo')}
          className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            section === 'todo'
              ? 'bg-white text-[#2F2A25] shadow-xs'
              : 'text-[#6C635B] hover:text-[#2F2A25]'
          }`}
        >
          Cose da fare ({completedCount}/{todos.length})
        </button>
        <button
          type="button"
          onClick={() => setSection('guests')}
          className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            section === 'guests'
              ? 'bg-white text-[#2F2A25] shadow-xs'
              : 'text-[#6C635B] hover:text-[#2F2A25]'
          }`}
        >
          Lista Invitati ({totalGuests})
        </button>
      </div>

      {section === 'todo' ? (
        <section className="stitch-card rounded-3xl p-5 sm:p-6 space-y-5">
          <form onSubmit={handleAddTask} className="flex gap-2">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Aggiungi qualcosa da fare..."
              aria-label="Nuova attività da fare"
              className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#FDFBF7] border border-[#2F2A25]/15 text-sm text-[#2F2A25] placeholder:text-[#6C635B]/65 focus:outline-none focus:ring-2 focus:ring-[#7D9D85]"
            />
            <button
              type="submit"
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#7D9D85] hover:bg-[#6E8E76] text-[#1A261D] font-bold text-sm flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Aggiungi</span>
            </button>
          </form>

          <ul className="divide-y divide-dashed divide-[#7D9D85]/35">
            {todos.map((item) => (
              <li key={item.id} className="py-3 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onToggleTodo(item.id)}
                  className="flex-1 min-h-[44px] flex items-center gap-3 text-left cursor-pointer group"
                >
                  <span
                    className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                      item.done
                        ? 'bg-[#7D9D85] border-[#7D9D85] text-white'
                        : 'bg-white border-[#2F2A25]/25 group-hover:border-[#7D9D85]'
                    }`}
                  >
                    {item.done && <Check className="w-3.5 h-3.5" />}
                  </span>
                  <span
                    className={`text-sm sm:text-base transition-colors ${
                      item.done ? 'line-through text-[#6C635B]/70' : 'text-[#2F2A25]'
                    }`}
                  >
                    {item.text}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteTodo(item.id)}
                  aria-label={`Elimina ${item.text}`}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#6C635B] hover:text-[#B96E58] hover:bg-[#F7E7E0]/45 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <section className="space-y-5">
          {/* Contatori Adulti / Bambini */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="stitch-card rounded-3xl p-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#6C635B]">Contatore</p>
                <h2 className="font-serif text-xl font-semibold text-[#2F2A25]">Adulti</h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onUpdateCounter('adults', -1)}
                  aria-label="Diminuisci adulti"
                  className="min-h-[44px] min-w-[44px] rounded-xl border border-[#2F2A25]/15 bg-[#FDFBF7] flex items-center justify-center hover:bg-[#F6F1E7] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-serif text-2xl font-semibold text-[#2F2A25] tabular-nums">
                  {guests.adults}
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateCounter('adults', 1)}
                  aria-label="Aumenta adulti"
                  className="min-h-[44px] min-w-[44px] rounded-xl bg-[#7D9D85] text-[#1A261D] flex items-center justify-center hover:bg-[#6E8E76] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="stitch-card rounded-3xl p-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#6C635B]">Contatore</p>
                <h2 className="font-serif text-xl font-semibold text-[#2F2A25]">Bambini</h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onUpdateCounter('children', -1)}
                  aria-label="Diminuisci bambini"
                  className="min-h-[44px] min-w-[44px] rounded-xl border border-[#2F2A25]/15 bg-[#FDFBF7] flex items-center justify-center hover:bg-[#F6F1E7] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-serif text-2xl font-semibold text-[#2F2A25] tabular-nums">
                  {guests.children}
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateCounter('children', 1)}
                  aria-label="Aumenta bambini"
                  className="min-h-[44px] min-w-[44px] rounded-xl bg-[#E8B4A2] text-[#2F2A25] flex items-center justify-center hover:bg-[#DFA28E] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Elenco nominativo */}
          <div className="stitch-card rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-semibold text-[#2F2A25]">
                Nomi confermati
              </h3>
              <span className="text-xs text-[#6C635B] tabular-nums">
                Totale ospiti: <strong className="text-[#2F2A25]">{totalGuests}</strong>
              </span>
            </div>

            <form onSubmit={handleAddGuest} className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Nome ospite o famiglia (es. Zia Elena)"
                aria-label="Nome ospite"
                className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FDFBF7] border border-[#2F2A25]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#7D9D85]"
              />
              <div className="flex gap-2">
                <select
                  value={guestType}
                  onChange={(e) => setGuestType(e.target.value as 'adult' | 'child')}
                  aria-label="Tipo ospite"
                  className="min-h-[44px] px-3 py-2 rounded-xl bg-white border border-[#2F2A25]/15 text-sm text-[#2F2A25]"
                >
                  <option value="adult">Adulto</option>
                  <option value="child">Bambino</option>
                </select>
                <button
                  type="submit"
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#7D9D85] hover:bg-[#6E8E76] text-[#1A261D] font-bold text-sm cursor-pointer whitespace-nowrap"
                >
                  Segna
                </button>
              </div>
            </form>

            {guests.entries.length === 0 ? (
              <p className="text-sm text-[#6C635B] py-2">
                Puoi usare i contatori sopra oppure annotare qui i nomi degli invitati confermati.
              </p>
            ) : (
              <ul className="divide-y divide-dashed divide-[#7D9D85]/30">
                {guests.entries.map((entry) => (
                  <li key={entry.id} className="py-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="font-semibold text-[#2F2A25]">{entry.name}</span>
                      <span aria-hidden="true" className="text-[#6C635B]">·</span>
                      <span className="text-xs text-[#6C635B]">
                        {entry.type === 'adult' ? 'Adulto' : 'Bambino'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveGuestEntry(entry.id)}
                      aria-label={`Rimuovi ${entry.name}`}
                      className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#6C635B] hover:text-[#B96E58] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
