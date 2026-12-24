import { render, screen, fireEvent } from '@testing-library/react';
import App, { services, cases, makePlan, planText } from './App';
beforeEach(()=>{window.location.hash='/';window.scrollTo=jest.fn()});
test('retains eight disciplines and ten conceptual portfolio themes',()=>{
 expect(services).toHaveLength(8);expect(cases).toHaveLength(10);
 expect(cases.every(c=>services.some(s=>s.id===c.service))).toBe(true);
});
test('briefing validates inputs and deduplicates service ids',()=>{
 expect(makePlan('unknown','ideia','foco',['branding'])).toBeNull();
 expect(makePlan('posicionar','ideia','foco',[])).toBeNull();
 const plan=makePlan('posicionar','ideia','foco',['branding','branding','grafico','invalid']);
 expect(plan.services).toEqual(['Design gráfico','Branding estratégico']);
 expect(plan.effort).toEqual([7,13]);
 expect(planText(plan)).toContain('Pontos não são horas, preço ou prazo');
 expect(planText(plan)).toContain('Sem contratação ou envio ao studio');
});
test('briefing complexity reflects preparation and channel scope',()=>{
 const a=makePlan('produto','validar','foco',['frontend']);
 const b=makePlan('produto','ideia','integrado',['frontend']);
 expect(b.effort[0]).toBeGreaterThan(a.effort[0]);
 expect(b.effort[1]).toBeGreaterThan(a.effort[1]);
});
test('renders distinct studio homepage',()=>{
 render(<App/>);expect(screen.getByRole('heading',{level:1,name:/Ideias com intenção/})).toBeInTheDocument();
 expect(screen.getByRole('link',{name:'Monte seu briefing'})).toBeInTheDocument();
});
test('service link prefills briefing and removing all services prevents download',()=>{
 window.location.hash='/briefing?servico=frontend';render(<App/>);
 expect(screen.getByRole('checkbox',{name:'Front-end moderno'})).toBeChecked();
 expect(screen.getByRole('checkbox',{name:'Branding estratégico'})).not.toBeChecked();
 fireEvent.click(screen.getByRole('checkbox',{name:'Front-end moderno'}));
 expect(screen.getByRole('status')).toHaveTextContent('Escolha uma disciplina.');
 expect(screen.queryByRole('button',{name:/Baixar rascunho/})).not.toBeInTheDocument();
 fireEvent.click(screen.getByRole('button',{name:/Usar recomendação/}));
 expect(screen.getByRole('button',{name:/Baixar rascunho/})).toBeInTheDocument();
});
