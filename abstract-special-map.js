class AbstractSpecialMap extends Map{
	
	__prepare_construct(iterable, config){
		if(iterable[Symbol.iterator] == null){
			config = iterable;
			iterable = undefined;
		}
		return [iterable, config];
	}
	
	__use_config(config){
	}
	
	/**
	 * @constructor
	 * @param {Iterable} iterable - итерируемый объект, для передачи в конструктор Map
	 * @param {any} config
	 */
	constructor(iterable, config){
		let doReturn;
		[iterable, config, doReturn] = this.__prepare_construct(iterable, config);
		
		if(doReturn){
			return doReturn;
		}
		
		if(iterable){
			super(iterable);
		}
		else{
			super();
		}
		
		this.__use_config(config);

	}
	
	__prepare_key(key){
		return key;
	}
	
	__create_default(key){
	}
	
	__alter_get(key){
	}
	
	__alter_has(key){
	}
	
	/** 
	 * @override Map.prototype.get
	 * @method
	 * @param {any} key - ключ
	 * @returned {*}
	 */
	get(key){
		key = this.__prepare_key(key);
		
		if(super.has(key)){
			return super.get(key);
		}
		else{
			let item = this.__create_default(key);
			if(item!==undefined){
				this.set(key, item);
			}
			else{
				item = this.__alter_get(key);
			}
			return item;
		}
	}
	
	has(key){
		key = this.__prepare_key(key);
		
		return super.has(key) || this.__alter_has(key);
	}
	
	__prepare_set(key, item){
		key = this.__prepare_key(key);
		return [key, item];
	}
	
	/** 
	 * @override Map.prototype.set
	 * @method
	 * @param {any} key - ключ
	 * @param {*} item - добавляемое значение
	 */
	set(key, item){
		[key, item] = this.__prepare_set(key, item);
		
		if(item!==undefined){
			super.set(key, item);
		}
		
		return this;
	}
	
};