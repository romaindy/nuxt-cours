export default defineEventHandler(async (event) => {
    const body = await readBody(event);
    console.log(body)

    if (body.name === 'Martin') {
        throw createError({status: 400, statusText: 'Monsieur Martin n\'a pas le droit de faire une commande.'});
    } else {
        return {
            success: true,
            message: "Votre commande a bien été prise en compte."
        }
    }
})