'use client'
import NavBar from '@/app/components/navbar';
import { withAuth } from '@/app/components/withAuth';
import FormularioEstoque from '@/app/components/FormularioEstoque';

function PaginaEdicao({ params }: { params: { id: string } }) {
  return (
    <section className='h-screen'>
      <NavBar texto={"Edição de Estoque"} />
      <FormularioEstoque id={params.id} />
    </section>
  );
}

export default withAuth(PaginaEdicao);