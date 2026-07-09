# Container-image fallback for the LangGraph scoring Lambda (BRD Risk #5).
# Only needed if the zipped bundle exceeds Lambda's 250 MB unzipped limit.
# Wired via CDK DockerImageFunction; the handler contract is unchanged.
FROM public.ecr.aws/lambda/python:3.12

COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

COPY handler.py graph.py ./
# shared/ is added to the image at build time via CDK bundling / a build arg.

CMD ["handler.handler"]
