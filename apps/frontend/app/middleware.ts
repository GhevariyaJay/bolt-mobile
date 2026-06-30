export default clerkMiddleware()

export const config = {
    matcher: ['/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|gif|png|svg|ico|webp|avif|eot|ttf|woff2?|map|json)$).*)'],
}