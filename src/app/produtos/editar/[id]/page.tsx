'use client';
import { use } from 'react'; 
import NavBar from '@/app/components/navbar';
import FormularioProduto from '@/app/components/FormularioProduto';
import { withAuth } from '@/app/components/withAuth';

function PaginaEdicao({ params }: { params: Promise<{ id: string }> }) {
  
  const parametrosResolvidos = use(params);

  return (
    <section className='h-screen'>
      <NavBar texto={"Edição de Produto"} />
      
      <FormularioProduto id={parametrosResolvidos.id} />
    </section>
  );
}

export default withAuth(PaginaEdicao);