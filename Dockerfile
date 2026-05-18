FROM apify/actor-node-puppeteer-chrome:20

# Copy just package.json and package-lock.json to speed up the build using Docker layer cache
COPY --chown=myuser:myuser package*.json ./

# Install NPM packages, skip optional and development dependencies to keep the image size small
RUN npm --quiet set progress=false \
    && npm install --omit=dev --omit=optional

# Next, copy the remaining files and directories with the source code
COPY --chown=myuser:myuser . ./

CMD npm start