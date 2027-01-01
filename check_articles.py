import re
s = open('about.html', encoding='utf-8').read()
text = re.sub(r'<script.*?</script>|<style.*?</style>', ' ', s, flags=re.S)
text = re.sub(r'<[^>]+>', ' ', text)
print(' '.join(text.split()))
