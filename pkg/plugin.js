
;(function ( $, window, document, undefined ) {

    var pluginName = 'slider',
        _search = '.waxed-slider',
        _api = [],
        defaults = {
            propertyName: "value"
        },
        inited = false
        ;

    function Instance(pluggable,element,dd){
      var that = this;
      this.pluggable = pluggable;
      this.element = element;
      this.o = element;
      this.t = pluginName;
      this.dd = dd;
      this.name = '';
      this.cfg = {
          items: 1,
          slideBy: 'page',
          autoplay: true,
          controls:false,
          autoplayButtonOutput:false,
          nav:false,
          arrowKeys:true
      };

      this.invalidate = function(RECORD){

      },

      this.setRecord = function(RECORD){
        if (typeof that.dd.name == 'undefined') return;
        var rec = that.pluggable.getvar(that.dd.name, RECORD);
        if (typeof rec != 'object') { return; };

      },


      this.free = function() {
        if (typeof this.slider != 'undefined') {
          this.slider.destroy();
          delete this.slider;
        }
      },

      this.init=function() {

        //$(that.element).
        //console.log('SLIDER', that.element);
        this.cfg.container = that.element;
        this.slider = tns(this.cfg);
        inited = true;
      },
      this._init_();
    }

    $.waxxx(pluginName, _search, Instance, _api);


})( jQuery, window, document );
/*--*/
//# sourceURL: /js/jam/boilerplate/plugin.js
