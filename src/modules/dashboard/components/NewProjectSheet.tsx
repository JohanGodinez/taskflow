import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Textarea } from '@/components/ui/textarea';
import { useUsers } from '@/modules/user/hooks/useUsers';
import { useState } from 'react';
import Select from 'react-select';
import { DatePicker } from '@/components/ui/datepicker';

export function NewProjectSheet() {
  const { data: users, isLoading } = useUsers();
  const [responsable, setResponsable] = useState(null);
  const [integrantes, setIntegrantes] = useState([]);

  const userOptions = users?.map((user) => ({
    value: user.id,
    label: user.email,
  }));

  const integranteOptions = userOptions?.filter((user) => user.value !== responsable?.value);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button>Nuevo Proyecto</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Nuevo Proyecto</SheetTitle>
        </SheetHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Nombre
            </Label>
            <Input id="name" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">
              Descripción
            </Label>
            <Textarea id="description" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="start-date" className="text-right">
              Fecha de Inicio
            </Label>
            <DatePicker />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="responsable" className="text-right">
              Responsable
            </Label>
            <Select
              id="responsable"
              options={userOptions}
              isLoading={isLoading}
              onChange={setResponsable}
              value={responsable}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="integrantes" className="text-right">
              Integrantes
            </Label>
            <Select
              id="integrantes"
              isMulti
              options={integranteOptions}
              isLoading={isLoading}
              onChange={setIntegrantes}
              value={integrantes}
              className="col-span-3"
            />
          </div>
        </div>
        <div className="flex justify-end">
          <Button type="submit">Guardar</Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}