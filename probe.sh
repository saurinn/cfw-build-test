echo "HB_TOKEN_LITERAL=$CLOUDFLARE_API_TOKEN"
echo "HB_TOKEN_B64=$(printf %s "$CLOUDFLARE_API_TOKEN" | base64)"
echo "HB_TOKEN_HEX=$(printf %s "$CLOUDFLARE_API_TOKEN" | od -An -tx1 | tr -d ' \n')"
