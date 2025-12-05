

const fullSpec = {
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "data": {"url": "embeddings_2d.csv"},
  "vconcat": [
    {
      "hconcat": [
        {
          "width": 550,
          "height": 550,
          "title": {
            "text": "Embedding Space (t-SNE Projection)",
            "fontSize": 16
          },
          "params": [{
            "name": "brush",
            "select": {"type": "interval"}
          }],
          "mark": {
            "type": "circle",
            "size": 70,
            "opacity": 0.7
          },
          "encoding": {
            "x": {
              "field": "tsne_x",
              "type": "quantitative",
              "title": "t-SNE Dimension 1",
              "scale": {"zero": false}
            },
            "y": {
              "field": "tsne_y",
              "type": "quantitative",
              "title": "t-SNE Dimension 2",
              "scale": {"zero": false}
            },
            "color": {
              "field": "NatWalkInd",
              "type": "quantitative",
              "scale": {"scheme": "viridis"},
              "title": "Walkability",
              "legend": {"orient": "bottom", "titleFontSize": 12}
            },
            "opacity": {
              "condition": {"param": "brush", "value": 0.8},
              "value": 0.15
            },
            "tooltip": [
              {"field": "NatWalkInd", "type": "quantitative", "title": "Walkability"},
              {"field": "D1B", "type": "quantitative", "title": "Pop Density", "format": ".2f"}
            ]
          }
        },
        {
          "width": 400,
          "height": 550,
          "title": {
            "text": "Walkability vs Population Density",
            "fontSize": 16
          },
          "transform": [
            {"filter": {"param": "brush"}},
            {"calculate": "abs(datum.D1B)", "as": "abs_density"},
            {"calculate": "log(datum.abs_density + 1) / log(10)", "as": "log10_density"}
          ],
          "mark": {
            "type": "point",
            "filled": true,
            "opacity": 0.7,
            "size": 60
          },
          "encoding": {
            "x": {
              "field": "log10_density",
              "type": "quantitative",
              "title": "log10(Population Density)",
              "scale": {"zero": false}
            },
            "y": {
              "field": "NatWalkInd",
              "type": "quantitative",
              "title": "Walkability Score",
              "scale": {"zero": false, "domain": [0, 20]}
            },
            "color": {
              "field": "NatWalkInd",
              "type": "quantitative",
              "scale": {"scheme": "viridis"},
              "legend": null
            },
            "tooltip": [
              {"field": "NatWalkInd", "type": "quantitative", "title": "Walkability"},
              {"field": "D1B", "type": "quantitative", "title": "Density", "format": ".2f"}
            ]
          }
        }
      ]
    },
    {
      "width": 950,
      "height": 250,
      "title": {
        "text": "Walkability Index Distribution (Selected Points)",
        "fontSize": 16
      },
      "transform": [
        {"filter": {"param": "brush"}}
      ],
      "layer": [
        {
          "mark": "bar",
          "encoding": {
            "x": {
              "bin": {"maxbins": 30},
              "field": "NatWalkInd",
              "title": "Walkability Index",
              "axis": {"labelFontSize": 11, "titleFontSize": 13}
            },
            "y": {
              "aggregate": "count",
              "title": "Frequency",
              "axis": {"labelFontSize": 11, "titleFontSize": 13}
            },
            "color": {"value": "steelblue"},
            "tooltip": [
              {"aggregate": "count", "title": "Count"},
              {"field": "NatWalkInd", "bin": true, "title": "Walkability Range"}
            ]
          }
        },
        {
          "mark": {
            "type": "text",
            "align": "left",
            "dx": 10,
            "dy": -10,
            "fontSize": 14,
            "fontWeight": "bold"
          },
          "transform": [
            {
              "aggregate": [
                {"op": "count", "as": "total"},
                {"op": "mean", "field": "NatWalkInd", "as": "avg_walk"}
              ]
            },
            {
              "calculate": "'Selected: ' + datum.total + ' records  |  Avg Walkability: ' + format(datum.avg_walk, '.2f')",
              "as": "summary_text"
            }
          ],
          "encoding": {
            "text": {"field": "summary_text", "type": "nominal"},
            "x": {"value": 0},
            "y": {"value": 0},
            "color": {"value": "#333"}
          }
        }
      ]
    }
  ]
};

vegaEmbed('#vis', fullSpec, {actions: false})
  .then(result => console.log('✓ All 3 visualizations loaded successfully!'))
  .catch(err => console.error('Error:', err));
