import { generateText } from "ai";
import { createTracer, model } from '../../helpers/index.js'

const QUESTION = 
    'Cuanto costarian juntos el curso de Typescript y el de Docker ' +
    'con un 20% de descuento? Dame tambien las horas totales';


const withoutTools = async() => {

    const tracer = createTracer('sin-herramientas');

    const { text } = await generateText({
        model,
        prompt: QUESTION,
        onStepEnd: tracer.onStepFinish
    });

    console.log('\n Respuesta:', text.green);
    console.log('\n ⚠️ Verificar los numeros contra el catalogo de cursos');

    return tracer.summary();
}

export const toolUseMain = async() => {

    const resultA = await withoutTools();

    console.log('\n ======= Comparativa =======')
    console.table({
        'Sin herramientas': resultA
    });

}