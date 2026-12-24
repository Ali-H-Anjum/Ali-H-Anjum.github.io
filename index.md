---
layout: default
title: Projects and experiments
---
## Projects

{% for p in site.projects %}
<div class="card"><a href="{{ p.url | relative_url }}">{{ p.title }}</a><br>{{ p.summary }}</div>
{% endfor %}

## Timeline

{% assign items = site.updates | sort: "date" | reverse %}
{% for u in items %}
<div class="card"><small>{{ u.date | date: "%b %-d, %Y" }} · {{ u.project }}</small><br><a href="{{ u.url | relative_url }}">{{ u.title }}</a></div>
{% endfor %}

## WER scoreboard

{% if site.data.results.size > 0 %}
<table><tr><th>Model</th><th>Version</th><th>Dataset</th><th>WER %</th></tr>
{% for r in site.data.results %}<tr><td>{{ r.model }}</td><td>{{ r.version }}</td><td>{{ r.dataset }}</td><td>{{ r.wer }}</td></tr>{% endfor %}
</table>
{% else %}
Baseline coming soon.
{% endif %}
