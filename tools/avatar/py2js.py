# converte o motor de desenho (Python) para JS; equivalencia conferida por conferir_js.py
import ast, json, os
# uso: python3 tools/avatar/py2js.py  (regrava components/avatar/v2/motor-avatar.js)
SRC=os.path.dirname(os.path.abspath(__file__))
MODS=['d','mais','v3','roupas','motor','prontos']
PULA={'foto'}
METODOS={'get','items','keys','values','update','replace','join','append','extend','index','split','strip','startswith','endswith','upper','lower','isalpha','islower','add','remove','group','findall','sub','search','count','find'}
RES=set('default new var in function this delete typeof void with export import class const let yield static super switch case catch try throw enum extends arguments eval null true false do else for if while return break continue instanceof interface package private protected public implements await B G'.split())
def n(x): return x+'_' if x in RES or x.startswith('$') else x

def alvos(t,out):
    if isinstance(t,ast.Name): out.add(t.id)
    elif isinstance(t,(ast.Tuple,ast.List)):
        for e in t.elts: alvos(e,out)
    elif isinstance(t,ast.Starred): alvos(t.value,out)

def locais(corpo):
    out=set(); fora=set()
    def v(no):
        if isinstance(no,(ast.FunctionDef,)): out.add(no.name); return
        if isinstance(no,(ast.Lambda,ast.ListComp,ast.GeneratorExp,ast.DictComp,ast.SetComp)): return
        if isinstance(no,ast.Assign):
            for t in no.targets: alvos(t,out)
        elif isinstance(no,(ast.AugAssign,ast.AnnAssign,ast.For)): alvos(no.target,out)
        elif isinstance(no,(ast.Global,ast.Nonlocal)): fora.update(no.names)
        elif isinstance(no,(ast.Import,ast.ImportFrom)):
            for a in no.names: out.add(a.asname or a.name)
        for f in ast.iter_child_nodes(no): v(f)
    for s in corpo: v(s)
    return out-fora

class C:
    def __init__(s,mod,glob): s.mod=mod; s.glob=glob; s.esc=[]; s.t=0
    def nome(s,x):
        for e in reversed(s.esc):
            if x in e: return n(x)
        if x in s.glob: return 'G.'+n(x)
        return 'B.'+n(x)
    def b(s,e):  # contexto booleano
        if isinstance(e,ast.BoolOp):
            return '('+(' && ' if isinstance(e.op,ast.And) else ' || ').join(s.b(v) for v in e.values)+')'
        if isinstance(e,ast.UnaryOp) and isinstance(e.op,ast.Not): return '!'+s.b(e.operand)
        if isinstance(e,ast.Compare): return s.x(e)
        return f'B.t({s.x(e)})'
    def args(s,a): return ','.join(('...B.it(%s)'%s.x(v.value)) if isinstance(v,ast.Starred) else s.x(v) for v in a)
    def kws(s,k): return '{'+','.join(f'...{s.x(v.value)}' if v.arg is None else f'{json.dumps(v.arg)}:{s.x(v.value)}' for v in k)+'}'
    def alvo(s,t):
        if isinstance(t,(ast.Tuple,ast.List)): return '['+','.join(s.alvo(e) for e in t.elts)+']'
        if isinstance(t,ast.Starred): return '...'+s.alvo(t.value)
        if isinstance(t,ast.Name): return s.nome(t.id)
        if isinstance(t,ast.Subscript): return f'{s.x(t.value)}[{s.x(t.slice)}]'
        return s.x(t)
    def comp(s,e,elt):
        nomes=set()
        for g in e.generators: alvos(g.target,nomes)
        def rec(i):
            if i==len(e.generators): return f'__r.push({elt()});'
            g=e.generators[i]
            it=s.x(g.iter)
            s.esc.append(set().union(*[_al(h.target) for h in e.generators[:i+1]]))
            cond=''.join(f'if(!({s.b(c)}))continue;' for c in g.ifs)
            tg=s.alvo(g.target); inner=rec(i+1); s.esc.pop()
            return f'for(const {tg} of B.it({it})){{{cond}{inner}}}'
        return '(()=>{const __r=[];'+rec(0)+'return __r;})()'
    def x(s,e):
        if isinstance(e,ast.Constant):
            v=e.value
            if v is None: return 'null'
            if v is True: return 'true'
            if v is False: return 'false'
            if isinstance(v,str): return json.dumps(v,ensure_ascii=False)
            return repr(v)
        if isinstance(e,ast.Name): return s.nome(e.id)
        if isinstance(e,ast.JoinedStr):
            p=[]
            for v in e.values:
                if isinstance(v,ast.Constant): p.append(json.dumps(v.value,ensure_ascii=False))
                else:
                    spec=''.join(c.value for c in v.format_spec.values) if v.format_spec else ''
                    p.append(f'B.f({s.x(v.value)},{json.dumps(spec)})' if spec else f'B.s({s.x(v.value)})')
            return '('+('+'.join(p) or '""')+')'
        if isinstance(e,ast.BinOp):
            a,b=s.x(e.left),s.x(e.right); o=type(e.op).__name__
            if o=='Add':
                direto=any(isinstance(z,ast.JoinedStr) or (isinstance(z,ast.Constant) and isinstance(z.value,(str,int,float))) for z in (e.left,e.right))
                return f'({a}+{b})' if direto else f'B.add({a},{b})'
            if o=='Mult': return f'B.mul({a},{b})'
            if o=='Sub': return f'({a}-{b})'
            if o=='Div': return f'({a}/{b})'
            if o=='Pow': return f'Math.pow({a},{b})'
            if o=='FloorDiv': return f'Math.floor({a}/{b})'
            if o=='Mod': return f'B.mod({a},{b})'
            if o=='BitOr': return f'B.uniao({a},{b})'
            raise Exception('op '+o)
        if isinstance(e,ast.UnaryOp):
            if isinstance(e.op,ast.USub): return f'(-{s.x(e.operand)})'
            if isinstance(e.op,ast.Not): return f'(!{s.b(e.operand)})'
            raise Exception('unary')
        if isinstance(e,ast.BoolOp):
            f='B.and' if isinstance(e.op,ast.And) else 'B.or'
            r=s.x(e.values[-1])
            for v in reversed(e.values[:-1]): r=f'{f}({s.x(v)},()=>{r})'
            return r
        if isinstance(e,ast.Compare):
            p=[]; a=e.left
            for op,c in zip(e.ops,e.comparators):
                l,r=s.x(a),s.x(c); o=type(op).__name__
                if o in('Is','IsNot'): p.append(f'({l}{"==" if o=="Is" else "!="}{r})')
                elif o in('Eq','NotEq'): p.append(f'{"" if o=="Eq" else "!"}B.eq({l},{r})')
                elif o in('In','NotIn'): p.append(f'{"" if o=="In" else "!"}B.in_({l},{r})')
                else: p.append(f'({l}{ {"Lt":"<","LtE":"<=","Gt":">","GtE":">="}[o] }{r})')
                a=c
            return '('+'&&'.join(p)+')'
        if isinstance(e,ast.IfExp): return f'({s.b(e.test)}?{s.x(e.body)}:{s.x(e.orelse)})'
        if isinstance(e,(ast.Tuple,ast.List)): return '['+s.args(e.elts)+']'
        if isinstance(e,ast.Set): return f'new Set([{s.args(e.elts)}])'
        if isinstance(e,ast.Dict):
            return '({'+','.join(f'...{s.x(v)}' if k is None else f'[{s.x(k)}]:{s.x(v)}' for k,v in zip(e.keys,e.values))+'})'
        if isinstance(e,(ast.ListComp,ast.GeneratorExp)): return s.comp(e,lambda:s.x(e.elt))
        if isinstance(e,ast.DictComp): return 'Object.fromEntries('+s.comp(e,lambda:f'[{s.x(e.key)},{s.x(e.value)}]')+')'
        if isinstance(e,ast.Attribute): return f'{s.x(e.value)}.{n(e.attr)}'
        if isinstance(e,ast.Subscript):
            v=s.x(e.value); i=e.slice
            if isinstance(i,ast.Slice):
                z=lambda q:'null' if q is None else s.x(q)
                return f'B.sl({v},{z(i.lower)},{z(i.upper)},{z(i.step)})'
            if isinstance(i,ast.Constant) and (isinstance(i.value,str) or i.value>=0): return f'{v}[{s.x(i)}]'
            return f'B.at({v},{s.x(i)})'
        if isinstance(e,ast.Lambda): return s.funcao(e.args,None,e.body)
        if isinstance(e,ast.Call):
            f=e.func
            if isinstance(f,ast.Name) and f.id=='dict' and not s.local(f.id):
                return '({'+','.join([f'...{s.x(a)}' for a in e.args]+[s.kws(e.keywords)[1:-1]])+'})'
            if isinstance(f,ast.Attribute) and f.attr in METODOS and not (isinstance(f.value,ast.Name) and f.value.id in MODS+['math']):
                a=[s.x(f.value)]+([s.args(e.args)] if e.args else [])+([s.kws(e.keywords)] if e.keywords else [])
                return f'B.M.{f.attr}({",".join(a)})'
            if e.keywords: return f'B.kw({s.x(f)},[{s.args(e.args)}],{s.kws(e.keywords)})'
            return f'{s.x(f)}({s.args(e.args)})'
        raise Exception('expr '+ast.dump(e)[:200])
    def local(s,x): return any(x in e for e in s.esc)
    def funcao(s,a,corpo,expr=None):
        nomes=[p.arg for p in a.posonlyargs+a.args]
        extra=[a.vararg.arg] if a.vararg else []
        loc=set(nomes+extra+([a.kwarg.arg] if a.kwarg else []))
        if corpo is not None: loc|=locais(corpo)
        sem=len(nomes)-len(a.defaults)
        ps=[]
        for i,p in enumerate(nomes):
            if i>=sem:
                d=s.x(a.defaults[i-sem]); ps.append(f'{n(p)}={d}')
            else: ps.append(n(p))
        if extra: ps.append('...'+n(extra[0]))
        s.esc.append(loc)
        if expr is not None: r=f'(({",".join(ps)})=>{s.x(expr)})'
        else:
            v=sorted(n(x) for x in loc-set(nomes)-set(extra))
            r=f'(function({",".join(ps)}){{'+('var '+','.join(v)+';' if v else '')+s.stmts(corpo)+'})'
        s.esc.pop()
        return f'B.def({r},{json.dumps(nomes)})' if corpo is not None else r
    def stmts(s,l): return ''.join(s.st(q) for q in l)
    def st(s,q):
        if isinstance(q,ast.Assign):
            v=s.x(q.value)
            if len(q.targets)==1: 
                t=q.targets[0]
                if isinstance(t,(ast.Tuple,ast.List)): return f';{s.alvo(t)}=B.it({v});\n'
                return f'{s.alvo(t)}={v};\n'
            s.t+=1; tmp=f'__a{s.t}'
            return f'{{const {tmp}={v};'+''.join(f'{s.alvo(t)}={tmp};' for t in q.targets)+'}\n'
        if isinstance(q,ast.AugAssign):
            t=s.alvo(q.target)
            e=ast.BinOp(left=q.target,op=q.op,right=q.value)
            return f'{t}={s.x(e)};\n'
        if isinstance(q,ast.Expr):
            if isinstance(q.value,ast.Constant): return ''
            return f';{s.x(q.value)};\n'
        if isinstance(q,ast.Return): return f'return {s.x(q.value) if q.value else "null"};\n'
        if isinstance(q,ast.If):
            r=f'if({s.b(q.test)}){{{s.stmts(q.body)}}}'
            return r+(f'else{{{s.stmts(q.orelse)}}}' if q.orelse else '')+'\n'
        if isinstance(q,ast.For):
            assert not q.orelse
            return f'for({s.alvo(q.target)} of B.it({s.x(q.iter)})){{{s.stmts(q.body)}}}\n'
        if isinstance(q,ast.While): return f'while({s.b(q.test)}){{{s.stmts(q.body)}}}\n'
        if isinstance(q,ast.FunctionDef):
            assert not q.decorator_list
            return f'{s.nome(q.name)}={s.funcao(q.args,q.body)};\n'
        if isinstance(q,(ast.Global,ast.Nonlocal,ast.Pass)): return ''
        if isinstance(q,ast.Continue): return 'continue;\n'
        if isinstance(q,ast.Break): return 'break;\n'
        if isinstance(q,ast.Raise): return f'throw new Error(String({s.x(q.exc.args[0]) if q.exc.args else 1}));\n'
        if isinstance(q,ast.Import):
            return ''.join(f'{s.nome(a.name)}=$m.{a.name};\n' for a in q.names if a.name in MODS or a.name in('math','re'))
        if isinstance(q,ast.ImportFrom):
            if q.module not in MODS: return ''
            return ''.join(f'{s.nome(a.asname or a.name)}=$m.{q.module}.{n(a.name)};\n' for a in q.names)
        raise Exception('stmt '+ast.dump(q)[:200])
def _al(t):
    o=set(); alvos(t,o); return o

def modulo(nome):
    arv=ast.parse(open(f'{SRC}/{nome}.py').read())
    glob=locais(arv.body)
    for no in ast.walk(arv):
        if isinstance(no,ast.Global): glob.update(no.names)
    c=C(nome,glob); out=[f'$m.{nome}=(function(){{const G={{}};$m.{nome}=G;\n']
    for q in arv.body:
        if isinstance(q,ast.If) and '__name__' in ast.unparse(q.test): continue
        if isinstance(q,ast.FunctionDef) and q.name in PULA: continue
        if isinstance(q,ast.Assign) and ast.unparse(q.targets[0])=='AQUI': continue
        if isinstance(q,ast.Assign) and ast.unparse(q.targets[0])=='FUNDOS':
            out.append('G.FUNDOS='+json.dumps(json.load(open(f'{SRC}/fundos.json')),ensure_ascii=False)+';\n'); continue
        out.append(c.st(q))
    out.append('return G;})();\n')
    return ''.join(out)

def gerar(dest):
    rt=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'runtime.js.parte')).read()
    open(dest,'w').write('// GERADO por py2js.py a partir de avatar-desenho/*.py. Nao editar a mao.\n'+rt+''.join(modulo(m) for m in MODS)+'self.AV=$m;\n})();\n')
if __name__=='__main__':
    gerar(os.path.join(SRC,'..','..','components','avatar','v2','motor-avatar.js'))
